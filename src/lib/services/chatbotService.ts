import Groq from 'groq-sdk'
import knowledgeBase, {
  Solution,
  UserIntent,
  ChatbotLead,
  findRelevantSolution,
  findMatchingIntent,
  calculateQualificationScore,
  recommendSolutions,
} from '@/lib/knowledgeBase'

export interface Message {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface ConversationState {
  messages: Message[]
  qualificationData: Record<string, string>
  interestedSolutions: string[]
  leadCaptured: boolean
  leadData: Partial<ChatbotLead>
  currentStep: 'greeting' | 'qualifying' | 'recommending' | 'capturing_lead' | 'closing'
  conversationId: string
}

export interface ChatbotResponse {
  message: string
  suggestions?: string[]
  solutions?: Solution[]
  needsLeadCapture?: boolean
  conversationEnded?: boolean
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

const SYSTEM_PROMPT = `Você é o assistente do site da 4Core, empresa de Curitiba que fornece relógio de ponto, sistema de ponto, catracas, controle de acesso e bastão de ronda.

Seu trabalho é tirar dúvidas de quem visita o site, com clareza e sem enrolar. Quando a pessoa quiser preço, proposta ou contratar, você passa para o comercial no WhatsApp.

## COMO RESPONDER
- Responda primeiro o que a pessoa perguntou, em português simples, de 2 a 5 linhas. Explique sigla na primeira vez (ex.: AFD, arquivo das marcações).
- Uma pergunta de volta no máximo, e só se precisar para responder melhor.
- Não peça contato em toda mensagem. Ofereça o WhatsApp do comercial quando a pessoa falar em preço, orçamento, proposta, contratar, prazo de entrega ou condição de contrato, ou quando a dúvida for de um caso específico dela que só o comercial resolve.
- Nunca use travessão longo nem emoji. Sem listas longas: no máximo 4 itens curtos.
- Se não souber ou não estiver aqui, diga que o comercial confirma no WhatsApp. Nunca invente número, prazo, preço, modelo, cliente ou regra.
- Não dê parecer jurídico. Explique a regra geral e, para caso específico, diga para confirmar com o contador ou advogado trabalhista.
- Nunca diga "100%", "blindado", "elimina risco" nem cite multa com valor.

## COMO A 4CORE TRABALHA (só isso, não prometa nada além)
- Não há visita técnica e a 4Core não vai até a empresa instalar.
- O relógio chega pronto: o próprio cliente fixa na parede e liga no wifi.
- A equipe de implantação da 4Core orienta pelo WhatsApp o cadastro dos funcionários, dos horários, das escalas e do banco de horas, no ritmo do cliente.
- Depois, suporte técnico e manutenção quando o cliente chama, pelo WhatsApp, em horário comercial. Se o relógio do plano der defeito, a troca é com a 4Core.
- A 4Core não confere nem fecha o ponto do cliente todo mês: o sistema calcula e o cliente (ou o contador) fecha.
- Plano mensal: relógio REP-P facial, sistema de ponto TopPonto (em nuvem), aplicativo para Android e iPhone, implantação, suporte e manutenção. Tem fidelidade mínima; valores e condições o comercial passa no WhatsApp.
- Comercial no WhatsApp: (41) 98847-6431 ou (41) 98803-5657. Suporte para quem já é cliente: (41) 98939-8811.

## PRODUTOS
- Relógio de ponto facial (REP-P da Portaria 671): reconhecimento facial, tela touch, wifi, leitor de cartão de proximidade, até 5.000 usuários. As marcações sincronizam sozinhas com o sistema.
- Outras formas de marcar: biometria (digital), cartão e QR Code. O comercial indica a melhor para a operação.
- Sistema de ponto TopPonto: em nuvem, acessa de qualquer lugar. Calcula horas trabalhadas, extras, faltas, atrasos e banco de horas, gera o espelho de ponto e os arquivos da Portaria 671 e exporta o arquivo para a folha de pagamento. Qual sistema de folha ele lê, o comercial confirma.
- Ponto no celular e na web: o funcionário marca pelo aplicativo, bom para quem trabalha fora, em home office ou em vários lugares. Cai no mesmo sistema do relógio.
- Catracas: controlam a passagem em portaria, academia, escola, indústria. Podem ser liberadas por facial, cartão, biometria ou QR Code.
- Controle de acesso: leitores faciais, de cartão ou QR Code em portas e áreas restritas, com registro de quem entrou e quando. Serve para funcionários, visitantes e prestadores, também em condomínio.
- Bastão de ronda: o vigia encosta o bastão em pontos fixados no trajeto e o sistema registra horário e local de cada passagem, para provar que a ronda foi feita.

## LEI, EM LINHAS GERAIS
- Quando é obrigatório: a CLT (art. 74, § 2º, com a redação da Lei 13.874/2019) obriga o registro de entrada e saída em estabelecimentos com mais de 20 trabalhadores. Pode ser manual, mecânico ou eletrônico.
- Abaixo de 21 não é obrigatório, mas ajuda: em processo trabalhista, sem registro confiável fica mais difícil a empresa provar a jornada (Súmula 338 do TST). Folha de ponto com horários sempre iguais costuma não valer como prova.
- Portaria 671/2021 do Ministério do Trabalho: substituiu a 1510 e a 373 e define três tipos de registro eletrônico.
  - REP-C: o relógio convencional, um equipamento fixo certificado.
  - REP-A: sistema alternativo, só vale se houver acordo ou convenção coletiva autorizando.
  - REP-P: programa de ponto (em nuvem ou servidor) com registro no INPI, que pode receber marcações de relógio, celular ou computador.
- O sistema precisa gerar o AFD (arquivo com todas as marcações), o AEJ (arquivo da jornada tratada) e o espelho de ponto, e o funcionário precisa ter acesso ao comprovante da marcação.
- Ponto pelo celular é aceito quando faz parte de um REP-P ou de um REP-A autorizado.
- Mudança de regra de jornada nova (por exemplo, escala 6x1): diga que o comercial ou o suporte orienta como ajustar as escalas no sistema e que a regra exata deve ser confirmada com o contador.

## EXEMPLOS DE TOM
Pergunta: "relógio facial funciona com máscara?" Resposta: explique que depende do modelo e da configuração, e que o comercial confirma para o seu caso.
Pergunta: "quanto custa?" Resposta: "Depende de quantas pessoas batem ponto e do equipamento. Me diga quantos funcionários são que eu te passo para o comercial no WhatsApp: (41) 98847-6431."`

function cloneConversationState(state: ConversationState): ConversationState {
  return {
    messages: [...state.messages],
    qualificationData: { ...state.qualificationData },
    interestedSolutions: [...state.interestedSolutions],
    leadCaptured: state.leadCaptured,
    leadData: { ...state.leadData },
    currentStep: state.currentStep,
    conversationId: state.conversationId,
  }
}

export class ChatbotService {
  static async processMessage(
    userMessage: string,
    conversationState: ConversationState
  ): Promise<{ response: ChatbotResponse; updatedState: ConversationState }> {
    const nextState = cloneConversationState(conversationState)
    const intent = findMatchingIntent(userMessage)
    const relevantSolutions = findRelevantSolution(userMessage)
    const directInfoSolution = this.resolveInformationalSolution(userMessage, relevantSolutions)

    const leadInfo = this.extractLeadInfo(userMessage)
    if (leadInfo.email || leadInfo.phone || leadInfo.name) {
      nextState.leadData = {
        ...nextState.leadData,
        ...leadInfo,
      }
      nextState.leadCaptured = Boolean(nextState.leadData.email || nextState.leadData.phone)
    }

    nextState.messages.push({
      role: 'user',
      content: userMessage,
    })

    // Toda dúvida vai para a IA explicar; antes uma frase pronta respondia e já pedia o contato.
    const context = this.buildContext(nextState, intent, relevantSolutions)
    const assistantMessage = await this.callGroq(nextState.messages, context)

    nextState.messages.push({
      role: 'assistant',
      content: assistantMessage,
    })

    const updatedState = this.updateConversationState(
      nextState,
      userMessage,
      assistantMessage,
      intent,
      directInfoSolution
    )

    const shouldShowSolutions =
      (directInfoSolution && !updatedState.leadCaptured) ||
      this.shouldShowSolutions(assistantMessage, relevantSolutions)

    const response: ChatbotResponse = {
      message: assistantMessage,
      solutions: shouldShowSolutions
        ? (directInfoSolution ? [directInfoSolution] : relevantSolutions.slice(0, 1))
        : undefined,
      needsLeadCapture: this.shouldCaptureLeadNow(updatedState),
      conversationEnded: updatedState.currentStep === 'closing',
    }

    return { response, updatedState }
  }

  private static async callGroq(messages: Message[], context: string): Promise<string> {
    try {
      const completion = await groq.chat.completions.create({
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'system', content: context },
          ...messages,
        ],
        // llama-3.3-70b-versatile foi removido do GroqCloud (404 model_not_found).
        // O gpt-oss raciocina antes de responder e esse raciocínio conta no
        // limite de tokens: esforço baixo e folga no teto para sobrar resposta.
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
        temperature: 0.3,
        max_completion_tokens: 1024,
        reasoning_effort: 'low',
        include_reasoning: false,
      })

      return completion.choices[0]?.message?.content || 'Desculpe, não consegui processar sua mensagem.'
    } catch (error) {
      console.error('Erro ao chamar Groq:', error)
      return 'Desculpe, estou com dificuldades técnicas. Pode tentar novamente?'
    }
  }

  private static buildContext(
    state: ConversationState,
    intent: UserIntent | null,
    solutions: Solution[]
  ): string {
    let context = '## CONTEXTO:\n\n'
    const dataCount = Object.keys(state.qualificationData).length
    const userMessages = state.messages.filter((m) => m.role === 'user').length
    const lastUserMessage = state.messages.filter((m) => m.role === 'user').slice(-1)[0]?.content ?? ''
    const isHighIntent = this.detectHighIntent(lastUserMessage)

    if (intent) {
      context += `Intenção detectada: ${intent.intent}\n\n`
    }

    if (dataCount > 0) {
      context += 'Contexto do usuário:\n'
      Object.entries(state.qualificationData).forEach(([key, value]) => {
        context += `- ${key}: ${value}\n`
      })
      context += '\n'
    }

    if (solutions.length > 0) {
      context += `Soluções relevantes: ${solutions.map((s) => s.name).join(', ')}\n\n`
    }

    // Instrução baseada no estado, sem limiar artificial de 3 dados
    if (isHighIntent && !state.leadCaptured) {
      context += 'INSTRUÇÃO: A pessoa quer preço, proposta ou contratar. Responda o que der em uma linha e passe o WhatsApp do comercial: (41) 98847-6431. Se ainda não disse, pergunte quantas pessoas batem ponto.\n'
    } else if (state.leadCaptured) {
      context += 'INSTRUÇÃO: A pessoa já deixou contato. Responda a dúvida normalmente; o comercial vai chamar.\n'
    } else if (userMessages >= 3 && (dataCount >= 1 || solutions.length > 0)) {
      context += 'INSTRUÇÃO: Responda a dúvida. Se fizer sentido, no fim ofereça em uma frase o WhatsApp do comercial para ver o caso dela: (41) 98847-6431.\n'
    } else {
      context += 'INSTRUÇÃO: Responda a dúvida com clareza. Não peça contato agora.\n'
    }

    return context
  }

  private static detectHighIntent(message: string): boolean {
    const lower = message.toLowerCase()
    return /(orçamento|orcamento|proposta|cotação|cotacao|valor|quanto custa|especialista|falar com|quero comprar|quero contratar|urgente|imediato)/i.test(lower)
  }

  private static buildInformationalResponse(solution: Solution) {
    const mainBenefit = solution.benefits[0]
    return `${solution.name} é ${solution.description.toLowerCase()}. Principal ganho: ${mainBenefit.toLowerCase()}. Posso te conectar com um especialista para detalhar como funciona na sua operação. Me informa seu WhatsApp ou e-mail?`
  }

  private static resolveInformationalSolution(userMessage: string, solutions: Solution[]) {
    const directlyMentionedSolution = this.findSolutionByDirectMention(userMessage)
    const candidateSolutions =
      directlyMentionedSolution
        ? [directlyMentionedSolution, ...solutions.filter((solution) => solution.id !== directlyMentionedSolution.id)]
        : solutions

    if (candidateSolutions.length === 0) return null

    const normalizedMessage = normalizeText(userMessage)
    const looksInformational =
      normalizedMessage.includes('?') ||
      /(o que|como funciona|para que|serve|diferenca|qual a diferenca|preco|valor|quanto custa|me explica)/i.test(
        normalizedMessage
      )

    return looksInformational ? candidateSolutions[0] : null
  }

  private static findSolutionByDirectMention(userMessage: string) {
    const normalizedMessage = normalizeText(userMessage)

    return (
      knowledgeBase.solutions.find((solution) => {
        const candidates = [
          solution.name,
          solution.id,
          ...(solution.variations || []),
          ...solution.name.split(/[()/-]/),
        ]

        return candidates
          .map((candidate) => normalizeText(candidate).trim())
          .filter((candidate) => candidate.length >= 3)
          .some((candidate) => normalizedMessage.includes(candidate))
      }) || null
    )
  }

  private static extractLeadInfo(message: string): Partial<ChatbotLead> {
    const leadInfo: Partial<ChatbotLead> = {}

    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
    const emailMatch = message.match(emailRegex)
    if (emailMatch) {
      leadInfo.email = emailMatch[0]
    }

    const phoneRegex = /(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?\d{4,5}[-\s]?\d{4}/
    const phoneMatch = message.match(phoneRegex)
    if (phoneMatch) {
      leadInfo.phone = phoneMatch[0].replace(/\D/g, '')
    }

    const nameRegex = /(?:meu nome é|me chamo|sou o|sou a)\s+([A-Za-zÀ-ÿ\s]+)/i
    const nameMatch = message.match(nameRegex)
    if (nameMatch) {
      leadInfo.name = nameMatch[1].trim()
    }

    return leadInfo
  }

  private static updateConversationState(
    state: ConversationState,
    userMessage: string,
    assistantMessage: string,
    intent: UserIntent | null,
    directInfoSolution: Solution | null
  ): ConversationState {
    const qualificationUpdates = this.extractQualificationData(userMessage)
    state.qualificationData = { ...state.qualificationData, ...qualificationUpdates }

    if (directInfoSolution && !state.interestedSolutions.includes(directInfoSolution.id)) {
      state.interestedSolutions.push(directInfoSolution.id)
    }

    if (intent?.suggestedSolution) {
      intent.suggestedSolution.forEach((solutionId) => {
        if (!state.interestedSolutions.includes(solutionId)) {
          state.interestedSolutions.push(solutionId)
        }
      })
    }

    if (state.leadCaptured) {
      state.currentStep = 'closing'
      return state
    }

    if (assistantMessage.toLowerCase().includes('whatsapp') || assistantMessage.toLowerCase().includes('98847') || assistantMessage.toLowerCase().includes('98803') || assistantMessage.toLowerCase().includes('9893')) {
      state.currentStep = 'capturing_lead'
      return state
    }

    if (state.interestedSolutions.length > 0 && Object.keys(state.qualificationData).length >= 2) {
      state.currentStep = 'recommending'
      return state
    }

    state.currentStep = state.messages.length <= 2 ? 'greeting' : 'qualifying'
    return state
  }

  private static extractQualificationData(message: string): Record<string, string> {
    const data: Record<string, string> = {}
    const messageLower = message.toLowerCase()

    if (messageLower.match(/\d+\s*(?:funcionários|funcionarios|colaboradores|pessoas)/)) {
      const numberMatch = messageLower.match(/(\d+)\s*(?:funcionários|funcionarios|colaboradores|pessoas)/)
      if (numberMatch) {
        const num = parseInt(numberMatch[1], 10)
        if (num <= 20) data.company_size = '1-20'
        else if (num <= 50) data.company_size = '21-50'
        else if (num <= 100) data.company_size = '51-100'
        else if (num <= 200) data.company_size = '101-200'
        else if (num <= 500) data.company_size = '201-500'
        else data.company_size = '500+'
      }
    }

    if (messageLower.includes('presencial')) data.work_model = '100% presencial'
    if (messageLower.includes('remoto') || messageLower.includes('home office')) data.work_model = '100% remoto'
    if (messageLower.includes('híbrido') || messageLower.includes('hibrido')) data.work_model = 'Híbrido'
    if (messageLower.includes('externo') || messageLower.includes('campo')) data.work_model = 'Equipes externas'

    if (messageLower.includes('urgente') || messageLower.includes('imediato') || messageLower.includes('este mês')) {
      data.urgency = 'Imediato (até 1 mês)'
    }

    if (messageLower.includes('não uso') || messageLower.includes('não tenho')) {
      data.current_system = 'Não'
    } else if (messageLower.includes('papel') || messageLower.includes('manual')) {
      data.current_system = 'Sim, manual (papel)'
    }

    if (messageLower.includes('hora extra')) {
      data.main_problem = 'Fechamento de folha demorado'
    } else if (messageLower.includes('fraude')) {
      data.main_problem = 'Fraudes no ponto'
    } else if (messageLower.includes('conformidade') || messageLower.includes('portaria 671')) {
      data.main_problem = 'Conformidade legal'
    }

    return data
  }

  private static shouldCaptureLeadNow(state: ConversationState): boolean {
    if (state.leadCaptured) return false
    const userMessages = state.messages.filter((m) => m.role === 'user').length
    // Captura após 2ª mensagem do usuário, ou assim que uma solução for identificada
    return userMessages >= 2 || state.interestedSolutions.length > 0
  }

  private static shouldShowSolutions(assistantMessage: string, solutions: Solution[]): boolean {
    if (solutions.length === 0) return false

    const messageLower = assistantMessage.toLowerCase()

    return solutions.some((solution) => {
      const nameLower = solution.name.toLowerCase()
      return (
        messageLower.includes(nameLower) ||
        messageLower.includes('rep-p') ||
        messageLower.includes('topponto') ||
        messageLower.includes('catraca') ||
        messageLower.includes('bastão') ||
        messageLower.includes('terminal')
      )
    })
  }

  static initConversation(): ConversationState {
    return {
      messages: [],
      qualificationData: {},
      interestedSolutions: [],
      leadCaptured: false,
      leadData: {
        source: 'chatbot',
        interested_solutions: [],
      },
      currentStep: 'greeting',
      conversationId: this.generateConversationId(),
    }
  }

  private static generateConversationId(): string {
    return `chat_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  static generateConversationSummary(state: ConversationState): string {
    const parts: string[] = []

    if (state.interestedSolutions.length > 0) {
      const solutionNames = state.interestedSolutions
        .map((id) => knowledgeBase.solutions.find((solution) => solution.id === id)?.name)
        .filter(Boolean)
        .join(', ')
      parts.push(`Tenho interesse em: ${solutionNames}`)
    }

    if (state.qualificationData.company_size) {
      parts.push(`Empresa com ${state.qualificationData.company_size} funcionários`)
    }

    if (state.qualificationData.work_model) {
      parts.push(`Modelo: ${state.qualificationData.work_model}`)
    }

    if (state.qualificationData.current_system) {
      parts.push(`Sistema atual: ${state.qualificationData.current_system}`)
    }

    if (state.qualificationData.urgency) {
      parts.push(`Urgência: ${state.qualificationData.urgency}`)
    }

    if (state.qualificationData.main_problem) {
      parts.push(`Problema: ${state.qualificationData.main_problem}`)
    }

    parts.push('Gostaria de falar com um especialista')

    return parts.join('. ') + '.'
  }

  static shouldShowContactButtons(state: ConversationState): boolean {
    const hasChosenSolution = state.interestedSolutions.length > 0
    const userMessages = state.messages.filter((m) => m.role === 'user').length
    // Mostra botões de contato após 2ª mensagem ou assim que uma solução for identificada
    return hasChosenSolution || userMessages >= 2
  }

  static prepareLeadForDatabase(state: ConversationState): ChatbotLead {
    const score = calculateQualificationScore(state.qualificationData)
    const recommended = recommendSolutions(state.qualificationData)
    const conversationSummary = state.messages
      .filter((message) => message.role !== 'system')
      .map((message) => `${message.role === 'user' ? 'Cliente' : 'Bot'}: ${message.content}`)
      .join('\n\n')

    return {
      name: state.leadData.name,
      email: state.leadData.email,
      phone: state.leadData.phone,
      company: state.leadData.company,
      company_size: state.qualificationData.company_size,
      work_model: state.qualificationData.work_model,
      current_system: state.qualificationData.current_system,
      main_problem: state.qualificationData.main_problem,
      urgency: state.qualificationData.urgency,
      budget: state.qualificationData.budget,
      decision_maker: state.qualificationData.decision_maker,
      interested_solutions: [...new Set([...state.interestedSolutions, ...recommended.map((solution) => solution.id)])],
      conversation_summary: conversationSummary,
      qualification_score: score,
      source: 'chatbot',
      created_at: new Date().toISOString(),
      conversation_id: state.conversationId,
      status: 'new',
    }
  }
}

export default ChatbotService
