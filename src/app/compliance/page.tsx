import type { Metadata } from 'next'
import Link from 'next/link'
import { company } from '@/data/company'

// Reescrita em 11/12/2026: a versão anterior listava testes de invasão, ISO, auditorias internas
// e canal de denúncias que a 4Core não tem. Aqui fica só o que é verdade: Portaria 671 e dados.

export const metadata: Metadata = {
  title: 'Portaria 671 e proteção de dados',
  description:
    'Como o relógio de ponto e o sistema da 4Core atendem a Portaria 671 e como os dados dos funcionários, inclusive o rosto, são tratados.',
}

const largura = 'mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16'

const blocos = [
  {
    titulo: 'Portaria 671',
    itens: [
      'O relógio de ponto facial é um REP-P, o tipo de registro por programa definido na Portaria 671/2021 do Ministério do Trabalho.',
      'O sistema de ponto TopPonto guarda cada marcação com data e hora e gera o AFD (arquivo das marcações), o AEJ (arquivo da jornada) e o espelho de ponto, que a fiscalização pode pedir.',
      'O funcionário tem acesso ao comprovante de cada marcação.',
    ],
  },
  {
    titulo: 'Dados dos funcionários',
    itens: [
      'Para marcar o ponto pelo rosto, o relógio guarda a imagem facial de cada funcionário. É um dado sensível pela LGPD (Lei 13.709/2018, art. 11).',
      'A empresa que contrata decide quem é cadastrado e para quê. A 4Core usa esses dados só para o controle de jornada.',
      'Dúvidas sobre os dados ou pedido de um titular: escreva para o e-mail abaixo.',
    ],
  },
]

export default function Pagina() {
  return (
    <>
      <section className="nebula-stage text-white">
        <div className={`${largura} pt-28 pb-12 lg:pt-36 lg:pb-14`}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Conformidade</p>
          <h1 className="mt-4 max-w-4xl text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(6vh,3.8rem)]">
            Portaria 671 e proteção de dados.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            O que o relógio e o sistema entregam para a fiscalização e como os dados da sua equipe são tratados.
          </p>
        </div>
      </section>
      <section className="bg-white py-14 md:py-20">
        <div className={`${largura} grid gap-6 lg:grid-cols-2`}>
          {blocos.map((b) => (
            <div key={b.titulo} className="rounded-[28px] border border-brand-light p-6 sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-deep">{b.titulo}</h2>
              <ul className="mt-4 space-y-3">
                {b.itens.map((t) => (
                  <li key={t.slice(0, 30)} className="flex gap-3 text-base leading-relaxed text-text-secondary">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-vibrant" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-sm text-text-secondary lg:col-span-2">
            Contato: <a href={`mailto:${company.email}`} className="font-semibold text-brand-vibrant hover:underline">{company.email}</a>.
            Para entender os tipos de registro, leia o guia{' '}
            <Link href="/guia/rep-c-rep-a-rep-p" className="font-semibold text-brand-vibrant hover:underline">REP-C, REP-A ou REP-P</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
