import type { Solution } from '@/data/solutions'
import { PaginaSolucao } from '@/components/solucao/PaginaSolucao'
import { DadosSolucao } from './DadosSolucao'

// Mantido com o mesmo nome e as mesmas props para não mexer nas páginas;
// o visual agora vem de PaginaSolucao (mesma linguagem da home).

interface SolutionPageTemplateProps {
  solution: Solution
  parentLink?: { href: string; label: string }
  /** Base path for variant links (e.g. /solucoes/relogio-de-ponto) */
  variantsBasePath?: string
  variantsTitle?: string
  variantsSubtitle?: string
}

export function SolutionPageTemplate({ solution, variantsBasePath, variantsTitle }: SolutionPageTemplateProps) {
  return (
    <>
      <DadosSolucao solution={solution} />
      <PaginaSolucao solucao={solution} basePath={variantsBasePath} tituloModelos={variantsTitle} />
    </>
  )
}
