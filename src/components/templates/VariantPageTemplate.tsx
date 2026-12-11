import type { Solution, SolutionVariant } from '@/data/solutions'
import { PaginaSolucao } from '@/components/solucao/PaginaSolucao'

// Mantido com o mesmo nome e as mesmas props para não mexer nas páginas;
// o visual agora vem de PaginaSolucao (mesma linguagem da home).

interface VariantPageTemplateProps {
  solution: Solution
  variant: SolutionVariant
  parentLink: { href: string; label: string }
}

export function VariantPageTemplate({ solution, variant, parentLink }: VariantPageTemplateProps) {
  return <PaginaSolucao solucao={solution} variante={variant} basePath={parentLink.href} />
}
