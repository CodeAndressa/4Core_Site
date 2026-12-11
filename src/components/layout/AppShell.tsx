'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FloatingContactMenu } from '@/components/layout/FloatingContactMenu'
import { Chatbot } from '@/components/ui/Chatbot'
import { cn } from '@/lib/utils'
import { registerServiceWorker } from '@/lib/sw-registration'
import { observeWebVitals } from '@/lib/web-vitals'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const isAdminRoute = pathname?.startsWith('/admin')
  const isHomeRoute = pathname === '/'
  // páginas com a barra fixa de WhatsApp no celular (home e páginas de cada solução)
  // no contato os canais já estão na própria página
  const temBarraNoCelular =
    isHomeRoute || pathname === '/sobre' || pathname === '/contato' || /^\/solucoes(\/|$)/.test(pathname ?? '')
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  // Register Service Worker + Start Web Vitals tracking + Abrir chatbot automaticamente após 3 segundos na HOME
  useEffect(() => {
    setHasMounted(true)
    
    // Register Service Worker for offline support & caching
    registerServiceWorker()
    
    // Start observing Web Vitals (LCP, FCP, CLS, FID, TTFB)
    observeWebVitals()
    
    if (isAdminRoute || !isHomeRoute) {
      setChatbotOpen(false)
      return
    }
    
    // Abrir sozinho em 3s cobria a oferta (no celular, a tela inteira) antes
    // de a pessoa ler. Agora: só no computador, depois de 20s, e nunca de novo
    // se ela já fechou o chat nesta visita.
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    if (!isDesktop || sessionStorage.getItem('chatbot_dismissed') === '1') {
      return
    }
    const timer = setTimeout(() => {
      setChatbotOpen(true)
    }, 20000)
    
    return () => clearTimeout(timer)
  }, [isAdminRoute, isHomeRoute])

  // a barra fixa do celular abre o chat por evento, sem depender deste estado
  useEffect(() => {
    const abrir = () => setChatbotOpen(true)
    window.addEventListener('abrir-chat-4core', abrir)
    return () => window.removeEventListener('abrir-chat-4core', abrir)
  }, [])

  if (isAdminRoute) {
    return <main className="min-h-screen">{children}</main>
  }

  return (
    <>
      <Header />
      <main className={cn('flex-1', isHomeRoute ? 'pt-0' : 'pt-[86px]')}>{children}</main>
      <Footer />
      {/* na home do celular quem faz esse papel é a BarraWhatsApp, para não ter dois botões flutuando */}
      <div className={temBarraNoCelular ? 'hidden lg:block' : undefined}>
        <FloatingContactMenu
          onOpenChatbot={() => setChatbotOpen(true)}
        />
      </div>
      <Chatbot 
        isOpen={chatbotOpen} 
        onClose={() => {
          sessionStorage.setItem('chatbot_dismissed', '1')
          setChatbotOpen(false)
        }} 
      />
    </>
  )
}
