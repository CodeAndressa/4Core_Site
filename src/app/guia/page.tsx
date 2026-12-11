import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { guias } from '@/data/guias'

// mesma largura da HomeNova (valor de módulo de cliente não chega à página de servidor)
const largura = 'mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16'

export const metadata: Metadata = {
  title: 'Guias de controle de ponto',
  description: 'Respostas curtas sobre ponto eletrônico: quando é obrigatório, REP-C, REP-A e REP-P e ponto pelo celular.',
}

export default function Pagina() {
  return (
    <>
      <section className="nebula-stage text-white">
        <div className={`${largura} pt-28 pb-12 lg:pt-36 lg:pb-14`}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Guias</p>
          <h1 className="mt-4 max-w-4xl text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(6vh,3.8rem)]">
            Dúvidas de ponto, respondidas em poucas linhas.
          </h1>
        </div>
      </section>
      <section className="bg-white py-14 md:py-20">
        <ul className={`${largura} grid gap-4 md:grid-cols-3`}>
          {guias.map((g) => (
            <li key={g.slug}>
              <Link href={`/guia/${g.slug}`} className="group flex h-full flex-col justify-between gap-6 rounded-[28px] border border-brand-light p-6 transition-colors hover:border-brand-vibrant">
                <div>
                  <h2 className="text-xl font-bold text-brand-deep">{g.titulo}</h2>
                  <p className="mt-2 text-text-secondary">{g.descricao}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-vibrant">
                  Ler o guia <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
