import type { Metadata } from 'next'
import { PaginaContato } from '@/components/paginas/PaginaContato'

export const metadata: Metadata = {
  title: 'Fale com um especialista',
  description:
    'Entre em contato com a 4Core. Nosso time de especialistas está pronto para ajudar sua empresa com controle de ponto e conformidade trabalhista.',
}

export default function Pagina() {
  return <PaginaContato />
}
