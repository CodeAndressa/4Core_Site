/**
 * Envia as conversões para Google Ads, GA4 e pixel da Meta.
 *
 * GA4 e Meta só ligam se as variáveis NEXT_PUBLIC_GA4_ID e NEXT_PUBLIC_META_PIXEL_ID
 * estiverem configuradas na Vercel (ver MarketingPixels.tsx). Sem elas, nada é enviado.
 */
import { fireGoogleAdsConversion } from './gtagConversion'

type ConversionKind = 'whatsapp' | 'form' | 'material'

type WindowWithPixels = Window & {
  gtag?: (...args: unknown[]) => void
  fbq?: (...args: unknown[]) => void
}

export function trackMarketingConversion(kind: ConversionKind, source?: string) {
  if (typeof window === 'undefined') return
  const w = window as WindowWithPixels

  // Google Ads: mesma ação de conversão de lead já usada nos formulários
  fireGoogleAdsConversion()

  // GA4: eventos recomendados pelo Google para geração de lead
  if (process.env.NEXT_PUBLIC_GA4_ID && typeof w.gtag === 'function') {
    w.gtag('event', kind === 'whatsapp' ? 'whatsapp_click' : 'generate_lead', {
      method: kind,
      lead_source: source,
    })
  }

  // Meta: "Contact" para WhatsApp, "Lead" para formulário e material
  if (process.env.NEXT_PUBLIC_META_PIXEL_ID && typeof w.fbq === 'function') {
    w.fbq('track', kind === 'whatsapp' ? 'Contact' : 'Lead', { content_name: source })
  }
}
