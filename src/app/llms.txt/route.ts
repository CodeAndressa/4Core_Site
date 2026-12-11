import { SITE_URL } from '@/lib/constants'
import { company } from '@/data/company'
import { solutions } from '@/data/solutions'
import { duvidas } from '@/data/duvidas'
import { guias } from '@/data/guias'
import { CONTACTS } from '@/lib/constants/contacts'

// /llms.txt: resumo da 4Core em texto simples, no formato proposto em llmstxt.org.
// Gerado dos mesmos dados do site, para não ficar desatualizado.
export const dynamic = 'force-static'

export function GET() {
  const linhas = [
    `# ${company.name}`,
    '',
    `> ${company.description}`,
    '',
    `Sede em ${company.address.city} (${company.address.state}). Orçamento, implantação e suporte pelo WhatsApp. A 4Core não faz visita técnica: o relógio chega pronto para o cliente instalar, com orientação da equipe.`,
    '',
    '## Soluções',
    '',
    ...solutions.flatMap((s) => [
      `- [${s.name}](${SITE_URL}/solucoes/${s.slug}): ${s.tagline}`,
      ...(s.variants ?? []).map((v) => `  - [${v.name}](${SITE_URL}/solucoes/${s.slug}/${v.slug}): ${v.shortDescription}`),
    ]),
    '',
    '## Perguntas frequentes',
    '',
    ...duvidas.flatMap((d) => [`### ${d.p}`, '', d.r, '']),
    '## Guias',
    '',
    ...guias.flatMap((g) => [`- [${g.titulo}](${SITE_URL}/guia/${g.slug}): ${g.resposta}`]),
    '',
    '## Contato',
    '',
    ...CONTACTS.comercial.map((c) => `- Comercial (WhatsApp): ${c.phone} ${c.whatsapp}`),
    `- Suporte para clientes (WhatsApp): ${CONTACTS.suporte.phone} ${CONTACTS.suporte.whatsapp}`,
    `- E-mail: ${company.email}`,
    `- Instagram: ${company.social.instagram}`,
    `- LinkedIn: ${company.social.linkedin}`,
    '',
    '## Páginas',
    '',
    `- [Início](${SITE_URL}/)`,
    `- [Todas as soluções](${SITE_URL}/solucoes)`,
    `- [Sobre a 4Core](${SITE_URL}/sobre)`,
    `- [Contato](${SITE_URL}/contato)`,
    `- [Guias](${SITE_URL}/guia)`,
    '',
  ]
  return new Response(linhas.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
