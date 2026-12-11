/**
 * Rastreio único de cliques no WhatsApp.
 *
 * Qualquer link para wa.me ou api.whatsapp.com do site passa por aqui, seja um <a>
 * (pego pelo WhatsAppClickTracker) ou um window.open do chat (openWhatsApp).
 * Em cada clique:
 *   1. grava o evento whatsapp_click no Supabase (painel /admin e ERP);
 *   2. dispara a conversão do Google Ads e os eventos de GA4 e pixel da Meta;
 *   3. acrescenta à mensagem de qual página a pessoa veio, para a equipe saber a origem.
 */
import { trackWhatsAppClick } from './trackEvent'
import { trackMarketingConversion } from './marketingPixels'

const WHATSAPP_HOSTS = ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com']
const ORIGIN_MARKER = 'Vim pelo site'

export function isWhatsAppUrl(href: string | null | undefined): boolean {
  if (!href) return false
  try {
    const url = new URL(href, 'https://www.4core.site')
    return WHATSAPP_HOSTS.includes(url.hostname)
  } catch {
    return false
  }
}

/** Nome legível da página atual, tirado do título ("Catracas - 4Core" vira "Catracas"). */
function currentPageLabel(): string {
  if (typeof document === 'undefined') return ''
  const path = window.location.pathname
  if (path === '/') return 'página inicial'
  const title = document.title.split(' - ')[0]?.trim()
  return title && title !== '4Core' ? title : path
}

/** Acrescenta "Vim pelo site (página X)" à mensagem, sem duplicar. */
export function withSiteOrigin(href: string): string {
  try {
    const url = new URL(href, 'https://www.4core.site')
    const text = url.searchParams.get('text') || 'Olá! Gostaria de falar com um especialista da 4Core.'
    if (text.includes(ORIGIN_MARKER)) return href
    url.searchParams.delete('text')
    // encodeURIComponent (e não searchParams) para o espaço virar %20: o WhatsApp mostra "+" literal
    const rest = url.searchParams.toString()
    const message = encodeURIComponent(`${text}\n\n(${ORIGIN_MARKER}: ${currentPageLabel()})`)
    return `${url.origin}${url.pathname}?text=${message}${rest ? `&${rest}` : ''}`
  } catch {
    return href
  }
}

/** Registra o clique em todos os destinos de medição. */
export function registerWhatsAppClick(source: string) {
  if (typeof window === 'undefined') return
  trackWhatsAppClick(window.location.pathname, source)
  trackMarketingConversion('whatsapp', source)
}

/** Para botões que abrem o WhatsApp por código (ex.: chat). */
export function openWhatsApp(href: string, source: string) {
  registerWhatsAppClick(source)
  window.open(withSiteOrigin(href), '_blank', 'noopener,noreferrer')
}
