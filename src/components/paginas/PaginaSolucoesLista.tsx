'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { solutions, type Solution } from '@/data/solutions'
import { PalavrasSobem } from '@/components/home/movimento'
import { BotaoOrcamento, ChamadaFinal, QuemResponde, largura } from '@/components/home/HomeNova'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'

// Lista de soluções: filtro em pílulas (a branca desliza até a escolhida) e cartões que
// se reorganizam com mola ao filtrar. Os textos vêm de src/data/solutions.ts.

const filtros: { id: 'todas' | Solution['category']; rotulo: string }[] = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'controle-de-jornada', rotulo: 'Ponto' },
  { id: 'controle-de-acesso', rotulo: 'Acesso' },
  { id: 'seguranca-operacional', rotulo: 'Segurança' },
]

export function PaginaSolucoesLista() {
  const reduzir = useReducedMotion()
  const [filtro, setFiltro] = useState<(typeof filtros)[number]['id']>('todas')
  const lista = solutions.filter((s) => filtro === 'todas' || s.category === filtro)

  return (
    <>
      <section id="inicio" className="nebula-stage text-white">
        {/* topo compacto: aqui a pessoa veio ver produto, então os cartões já aparecem na primeira tela */}
        <div className={`${largura} grid gap-6 pt-28 pb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16 lg:pt-32 lg:pb-12`}>
          <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Soluções</p>
          <h1 className="mt-4 max-w-4xl text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(5.6vh,3.6rem)]">
            <PalavrasSobem aoCarregar atraso={0.05}>
              Ponto, acesso e ronda, <span className="text-purple-300">com sistema e suporte.</span>
            </PalavrasSobem>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            A 4Core fornece o equipamento e o sistema, guia a implantação pelo WhatsApp e continua atendendo depois.
          </p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <BotaoOrcamento origem="solucoes_topo" className="w-full sm:w-auto sm:self-start lg:self-end" />
            <QuemResponde />
          </div>
        </div>
      </section>

      <section className="bg-white pt-8 pb-14 md:pt-10 md:pb-20">
        <div className={largura}>
          <div role="tablist" aria-label="Filtrar soluções" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {filtros.map((f) => {
              const on = f.id === filtro
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFiltro(f.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-white' : 'text-brand-deep/70 hover:text-brand-deep'}`}
                >
                  {on && (
                    <motion.span
                      layoutId="filtro-solucoes"
                      className="absolute inset-0 rounded-full bg-brand-deep"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {!on && <span className="absolute inset-0 rounded-full border border-black/10" />}
                  <span className="relative">{f.rotulo}</span>
                </button>
              )
            })}
          </div>

          <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {lista.map((s) => (
                <motion.li
                  key={s.slug}
                  layout={!reduzir}
                  initial={reduzir ? false : { opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={reduzir ? undefined : { opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                >
                  <Link
                    href={`/solucoes/${s.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/[0.06] bg-surface-gray transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(15,0,34,0.35)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-white">
                      <Image
                        src={s.image}
                        alt={s.name}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
                        className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-brand-deep/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                        {s.categoryLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-lg font-bold text-brand-deep">{s.name}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{s.tagline}</p>
                      <span className="mt-auto flex items-center justify-between pt-5">
                        <span className="text-sm font-semibold text-brand-deep">
                          {s.variants?.length ? `${s.variants.length} modelos` : 'Ver detalhes'}
                        </span>
                        <span className="grid size-10 place-items-center rounded-full bg-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 group-hover:-rotate-45 group-hover:bg-brand-vibrant">
                          <ArrowRight className="size-4" aria-hidden />
                        </span>
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>

      <ChamadaFinal titulo="Não sabe qual serve? Conta como a sua empresa trabalha." />
      <BarraWhatsApp />
    </>
  )
}
