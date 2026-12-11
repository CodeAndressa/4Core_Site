import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

// Libera o site para buscadores e para os robôs das IAs (ChatGPT, Claude, Perplexity, Gemini),
// para a 4Core poder ser citada quando alguém pergunta por relógio de ponto em Curitiba.
const robosDeIA = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
]

export default function robots(): MetadataRoute.Robots {
  const fechado = ['/api/', '/admin']
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: fechado },
      ...robosDeIA.map((userAgent) => ({ userAgent, allow: '/', disallow: fechado })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
