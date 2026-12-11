import { SITE_URL } from '@/lib/constants'
import type { Solution, SolutionVariant } from '@/data/solutions'

// Dados estruturados de cada página de solução: o serviço oferecido em Curitiba
// e a trilha de navegação (Início > Soluções > Produto > Modelo), para o Google e as IAs.
export function DadosSolucao({ solution, variant }: { solution: Solution; variant?: SolutionVariant }) {
  const urlSolucao = `${SITE_URL}/solucoes/${solution.slug}`
  const url = variant ? `${urlSolucao}/${variant.slug}` : urlSolucao
  const nome = variant ? `${solution.name}: ${variant.name}` : solution.name
  const dados = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: nome,
      description: variant ? variant.shortDescription : solution.description,
      url,
      image: `${SITE_URL}${variant ? variant.image : solution.image}`,
      serviceType: solution.categoryLabel,
      areaServed: [
        { '@type': 'City', name: 'Curitiba' },
        { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Curitiba' },
      ],
      provider: { '@id': `${SITE_URL}/#empresa` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Soluções', item: `${SITE_URL}/solucoes` },
        { '@type': 'ListItem', position: 3, name: solution.name, item: urlSolucao },
        ...(variant ? [{ '@type': 'ListItem', position: 4, name: variant.name, item: url }] : []),
      ],
    },
  ]
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
}
