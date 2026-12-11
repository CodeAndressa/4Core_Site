import type { Metadata } from 'next'
import { PaginaSobre } from '@/components/paginas/PaginaSobre'

export const metadata: Metadata = {
  title: 'Sobre a 4Core',
  description:
    'Consultoria especializada em conformidade trabalhista e controle de ponto. O relógio é o meio. A conformidade é o fim.',
}

export default function Pagina() {
  return <PaginaSobre />
}
