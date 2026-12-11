import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PaginaGuia } from '@/components/paginas/PaginaGuia'
import { getGuia, guias } from '@/data/guias'
import { SITE_URL } from '@/lib/constants'

export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const guia = getGuia(slug)
  if (!guia) return {}
  return {
    title: guia.tituloBusca,
    description: guia.descricao,
    alternates: { canonical: `${SITE_URL}/guia/${guia.slug}` },
    openGraph: { title: guia.titulo, description: guia.descricao, type: 'article' },
  }
}

export default async function Pagina({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guia = getGuia(slug)
  if (!guia) notFound()
  const url = `${SITE_URL}/guia/${guia.slug}`
  const dados = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guia.titulo,
      description: guia.descricao,
      url,
      dateModified: guia.atualizado,
      inLanguage: 'pt-BR',
      author: { '@id': `${SITE_URL}/#empresa` },
      publisher: { '@id': `${SITE_URL}/#empresa` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [{ p: guia.titulo, r: guia.resposta }, ...guia.perguntas].map((q) => ({
        '@type': 'Question',
        name: q.p,
        acceptedAnswer: { '@type': 'Answer', text: q.r },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Guias', item: `${SITE_URL}/guia` },
        { '@type': 'ListItem', position: 3, name: guia.titulo, item: url },
      ],
    },
  ]
  const outros = guias.filter((g) => g.slug !== guia.slug).map(({ slug, titulo }) => ({ slug, titulo }))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <PaginaGuia guia={guia} outros={outros} />
    </>
  )
}
