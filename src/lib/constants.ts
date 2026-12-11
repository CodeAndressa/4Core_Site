/**
 * Constantes globais do projeto.
 * Valores com prefixo NEXT_PUBLIC_ são acessíveis no client.
 * 
 * IMPORTANTE: Todos os números comerciais estão centralizados em src/data/contacts.ts
 * Nenhum outro telefone deve estar no projeto além do suporte.
 */

import { getCommercialNumber } from '@/data/contacts'

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || getCommercialNumber()

export const WHATSAPP_MESSAGE =
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
  'Olá! Gostaria de falar com um especialista da 4Core.'

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage || WHATSAPP_MESSAGE
  const encodedMessage = encodeURIComponent(msg)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
}

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.4core.site').replace(/\/$/, '')

export const EMPLOYEE_RANGES = [
  { value: '1-10', label: 'Até 10 funcionários' },
  { value: '11-30', label: '11 a 30 funcionários' },
  { value: '31-100', label: '31 a 100 funcionários' },
  { value: '100+', label: 'Mais de 100 funcionários' },
] as const

export const ROUTES = {
  home: '/',
  solutions: '/solucoes',
  solution: (category: string, slug: string) => `/solucoes/${category}/${slug}`,
  about: '/sobre',
  contact: '/contato',
} as const
