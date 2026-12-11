'use client'

import { useEffect } from 'react'
import { isWhatsAppUrl, registerWhatsAppClick, withSiteOrigin } from '@/lib/tracking/whatsapp'

/**
 * Ouvinte global: registra o clique em qualquer link de WhatsApp do site
 * (botão flutuante, hero, rodapé, páginas de solução) sem depender de cada botão.
 * Também acrescenta à mensagem de qual página a pessoa veio.
 */
export function WhatsAppClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (window.location.pathname.startsWith('/admin')) return
      const target = event.target as Element | null
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || !isWhatsAppUrl(anchor.href)) return

      // A mensagem é ajustada antes do navegador seguir o link
      anchor.href = withSiteOrigin(anchor.href)
      const sourceEl = anchor.closest('[data-whatsapp-source]') as HTMLElement | null
      const fallback = `link: ${(anchor.textContent || '').trim().slice(0, 60)}`
      registerWhatsAppClick(sourceEl?.dataset.whatsappSource || fallback)
    }

    // Captura: roda antes dos onClick dos botões e funciona até em link gerado depois
    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [])

  return null
}
