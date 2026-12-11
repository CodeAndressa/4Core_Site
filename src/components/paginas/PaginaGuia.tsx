'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PalavrasSobem, Reveal } from '@/components/home/movimento'
import { BotaoOrcamento, ChamadaFinal, largura } from '@/components/home/HomeNova'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'
import type { Guia } from '@/data/guias'

// Guia de dúvida de lei ou de uso: a resposta curta no topo (é o trecho que o Google e as IAs citam),
// depois o detalhe, as perguntas, as fontes e o WhatsApp com a pergunta pronta.
export function PaginaGuia({ guia, outros }: { guia: Guia; outros: Pick<Guia, 'slug' | 'titulo'>[] }) {
  const data = new Date(guia.atualizado + 'T12:00:00').toLocaleDateString('pt-BR')
  return (
    <>
      <section id="inicio" className="nebula-stage text-white">
        <div className={`${largura} pt-28 pb-12 lg:pt-36 lg:pb-14`}>
          <nav aria-label="Você está em" className="text-xs text-white/50">
            <Link href="/" className="hover:text-white">Início</Link> <span aria-hidden>/</span>{' '}
            <Link href="/guia" className="hover:text-white">Guias</Link>
          </nav>
          <h1 className="mt-4 max-w-5xl text-[2rem] leading-[1.08] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(6vh,3.8rem)]">
            <PalavrasSobem aoCarregar atraso={0.05}>{guia.titulo}</PalavrasSobem>
          </h1>
          <div className="mt-6 max-w-3xl rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Resposta curta</p>
            <p className="mt-2 text-base leading-relaxed text-white/90 sm:text-lg">{guia.resposta}</p>
          </div>
          <p className="mt-4 text-xs text-white/45">Atualizado em {data}. Regra geral, não é parecer jurídico.</p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className={`${largura} grid gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-20`}>
          <article className="max-w-3xl space-y-10">
            {guia.secoes.map((secao) => (
              <Reveal key={secao.titulo}>
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-deep md:text-3xl">{secao.titulo}</h2>
                {secao.paragrafos.map((par) => (
                  <p key={par.slice(0, 32)} className="mt-3 text-base leading-relaxed text-text-secondary md:text-lg">
                    {par}
                  </p>
                ))}
              </Reveal>
            ))}

            <Reveal>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-deep md:text-3xl">Perguntas comuns</h2>
              <dl className="mt-4 divide-y divide-brand-light rounded-3xl border border-brand-light">
                {guia.perguntas.map((item) => (
                  <div key={item.p} className="p-5 sm:p-6">
                    <dt className="font-semibold text-brand-deep">{item.p}</dt>
                    <dd className="mt-2 text-text-secondary">{item.r}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div>
              <p className="text-sm font-semibold text-brand-deep">Fontes</p>
              <ul className="mt-2 space-y-1 text-sm">
                {guia.fontes.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-brand-vibrant underline-offset-4 hover:underline">
                      {f.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[28px] bg-brand-deep p-6 text-white">
              <p className="text-lg font-bold">Ficou alguma dúvida no seu caso?</p>
              <p className="mt-2 text-sm text-white/70">Mande no WhatsApp. O comercial responde e explica como fica na sua empresa.</p>
              <BotaoOrcamento origem={`guia_${guia.slug}`} mensagem={guia.mensagem} className="mt-5 w-full" />
            </div>
            {outros.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-brand-deep">Outros guias</p>
                <ul className="mt-3 space-y-2">
                  {outros.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/guia/${o.slug}`} className="group flex items-start justify-between gap-3 rounded-2xl border border-brand-light p-4 text-sm font-medium text-brand-deep transition-colors hover:border-brand-vibrant">
                        {o.titulo}
                        <ArrowUpRight className="size-4 shrink-0 text-brand-vibrant" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <ChamadaFinal mensagem={guia.mensagem} />
      <BarraWhatsApp mensagem={guia.mensagem} />
    </>
  )
}
