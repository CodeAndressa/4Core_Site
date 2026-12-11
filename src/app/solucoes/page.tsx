import type { Metadata } from 'next'
import { PaginaSolucoesLista } from '@/components/paginas/PaginaSolucoesLista'

export const metadata: Metadata = {
  title: 'Soluções: relógio de ponto, catracas e controle de acesso',
  description:
    'Relógio de ponto, ponto web, catracas, controle de acesso e bastão de ronda, com sistema e suporte da 4Core, de Curitiba.',
}

export default function Pagina() {
  return <PaginaSolucoesLista />
}
