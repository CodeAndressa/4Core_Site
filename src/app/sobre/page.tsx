import type { Metadata } from 'next'
import { PaginaSobre } from '@/components/paginas/PaginaSobre'

export const metadata: Metadata = {
  title: 'Sobre a 4Core',
  description:
    'A 4Core, de Curitiba, fornece relógio de ponto, sistema e suporte numa mensalidade, com implantação guiada pelo WhatsApp. Também catracas, controle de acesso e bastão de ronda.',
}

export default function Pagina() {
  return <PaginaSobre />
}
