import { NextRequest, NextResponse } from 'next/server'
import ChatbotService, { ConversationState } from '@/lib/services/chatbotService'
import { supabaseAdmin } from '@/lib/supabase'
import { enforceRateLimit, validateTrustedOrigin } from '@/lib/apiSecurity'
import { createLead } from '@/lib/services/leadService'
import { notifyNewLead } from '@/lib/email'

export async function POST(request: NextRequest) {
  const originCheck = validateTrustedOrigin(request)
  if (!originCheck.ok) {
    return originCheck.response
  }

  const rateLimit = enforceRateLimit(request, 'chatbot:message', {
    limit: 30,
    windowMs: 5 * 60 * 1000,
  })
  if (!rateLimit.ok) {
    return rateLimit.response
  }

  try {
    const body = await request.json()
    const { message, conversationState } = body

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Mensagem é obrigatória' },
        { status: 400 }
      )
    }

    const previousState: ConversationState | null = conversationState || null
    const state = previousState || ChatbotService.initConversation()
    const { response, updatedState } = await ChatbotService.processMessage(message, state)
    const showContactButtons = ChatbotService.shouldShowContactButtons(updatedState)

    const leadJustCaptured = updatedState.leadCaptured && !previousState?.leadCaptured
    if (leadJustCaptured) {
      const saveResult = await saveLead(updatedState)

      // Não derruba a conversa: a pessoa acabou de deixar o contato e
      // receberia "Desculpe, tive um problema" justo nessa hora.
      if (!saveResult.success) {
        console.error('[chatbot] Lead não salvo nem avisado:', saveResult.error)
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        message: response.message,
        solutions: response.solutions,
        needsLeadCapture: response.needsLeadCapture,
        conversationEnded: response.conversationEnded,
        conversationState: updatedState,
        showContactButtons,
      },
    })
  } catch (error) {
    console.error('Erro no chatbot:', error)
    return NextResponse.json(
      { success: false, error: 'Erro ao processar mensagem' },
      { status: 500 }
    )
  }
}

async function saveLead(state: ConversationState) {
  if (!supabaseAdmin) {
    console.error('Supabase não configurado')
    return { success: false as const, error: 'CRM não configurado' }
  }

  try {
    const leadData = ChatbotService.prepareLeadForDatabase(state)

    const { error } = await supabaseAdmin.from('chatbot_leads').insert(leadData)

    if (error) {
      console.error('Erro ao salvar lead:', error)
    }

    // A tabela chatbot_leads não aparece no painel de leads (/admin), que lê
    // só "leads". Copia o contato para lá e avisa o comercial por e-mail.
    const resumo = state.messages
      .filter((m) => m.role === 'user')
      .map((m) => m.content)
      .join(' | ')
      .slice(0, 1500)
    const qualificacao = Object.entries(state.qualificationData)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ')

    const copia = await createLead({
      name: leadData.name || 'Lead do chat do site',
      email: leadData.email || undefined,
      phone: leadData.phone || undefined,
      company: leadData.company || undefined,
      message: [qualificacao, `Conversa: ${resumo}`].filter(Boolean).join('\n'),
      source_page: '/chatbot',
      source_channel: 'form',
      interest: leadData.interested_solutions?.join(', ') || 'Chat do site',
    })
    if (!copia.success) {
      console.error('[chatbot] Erro ao copiar lead para leads:', copia.error)
    }

    const aviso = await notifyNewLead({
      origem: 'Chat do site',
      name: leadData.name,
      email: leadData.email,
      phone: leadData.phone,
      company: leadData.company,
      interest: leadData.interested_solutions?.join(', '),
      message: `${qualificacao ? qualificacao + '\n' : ''}O que a pessoa escreveu: ${resumo}`,
    })

    if (error && !copia.success && !aviso.success) {
      return { success: false as const, error: error.message }
    }

    return { success: true as const }
  } catch (error) {
    console.error('Erro ao salvar lead:', error)
    return { success: false as const, error: 'Erro interno ao salvar lead' }
  }
}
