'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, FileCheck2, ScanFace, Send, Table2 } from 'lucide-react'

// Mostra na primeira tela o que a 4Core faz, sem número inventado: as etapas do mês
// vão sendo marcadas uma a uma, como acontece de verdade, e o ciclo recomeça.

const etapas = [
  { icone: ScanFace, titulo: 'Batida registrada no relógio facial', detalhe: 'sem papel e sem cartão' },
  { icone: Table2, titulo: 'Espelho de ponto conferido', detalhe: 'faltas, atrasos e horas extras' },
  { icone: FileCheck2, titulo: 'Arquivos da Portaria 671 gerados', detalhe: 'AFD e AEJ prontos para fiscalização' },
  { icone: Send, titulo: 'Enviado para a sua folha', detalhe: 'sem digitar nada de novo' },
] as const

const PASSO_MS = 1300

export function PainelFechamento() {
  const reduzir = useReducedMotion()
  const [feitas, setFeitas] = useState(reduzir ? etapas.length : 0)

  useEffect(() => {
    if (reduzir) return
    const timer = setInterval(() => {
      setFeitas((n) => (n >= etapas.length + 2 ? 0 : n + 1))
    }, PASSO_MS)
    return () => clearInterval(timer)
  }, [reduzir])

  const concluidas = Math.min(feitas, etapas.length)
  const tudoPronto = concluidas === etapas.length

  return (
    <div className="relative">
      {/* foto do equipamento atrás do painel, só em telas maiores */}
      <div aria-hidden className="pointer-events-none absolute -top-20 -right-12 hidden w-[40%] lg:block xl:-right-20">
        <Image
          src="/images/products/facial-reader.png"
          alt=""
          width={420}
          height={560}
          className="h-auto w-full drop-shadow-[0_30px_60px_rgba(123,0,255,0.35)]"
          priority
        />
      </div>

      <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-5 lg:mt-24 lg:max-w-[420px]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-brand-lilac/80 uppercase">
              O que a 4Core cuida
            </p>
            <p className="mt-0.5 text-base font-semibold text-white">Fechamento do ponto do mês</p>
          </div>
          <motion.span
            key={tudoPronto ? 'pronto' : 'andamento'}
            initial={reduzir ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
              tudoPronto ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/10 text-white/70'
            }`}
          >
            {tudoPronto ? 'Folha pronta' : `${concluidas} de ${etapas.length}`}
          </motion.span>
        </div>

        {/* barra de progresso */}
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-vibrant to-fuchsia-400"
            animate={{ width: `${(concluidas / etapas.length) * 100}%` }}
            transition={{ duration: reduzir ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <ul className="mt-3 space-y-2">
          {etapas.map((etapa, i) => {
            const feita = i < concluidas
            const atual = i === concluidas && !tudoPronto
            const Icone = etapa.icone
            return (
              <li
                key={etapa.titulo}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-500 ${
                  feita ? 'bg-white/[0.07]' : atual ? 'bg-white/[0.04]' : 'bg-transparent'
                }`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
                    feita ? 'bg-brand-vibrant text-white' : 'bg-white/10 text-white/50'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {feita ? (
                      <motion.span
                        key="ok"
                        initial={reduzir ? false : { scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                      >
                        <Check className="size-4" strokeWidth={3} aria-hidden />
                      </motion.span>
                    ) : (
                      <motion.span key="icone" initial={false} exit={{ scale: 0 }}>
                        <Icone className="size-4" aria-hidden />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="min-w-0">
                  <span className={`block text-sm font-semibold ${feita || atual ? 'text-white' : 'text-white/55'}`}>
                    {etapa.titulo}
                  </span>
                  <span className="block truncate text-xs text-white/50">{etapa.detalhe}</span>
                </span>
                {atual && !reduzir && (
                  <span className="ml-auto flex gap-1" aria-hidden>
                    {[0, 1, 2].map((p) => (
                      <motion.span
                        key={p}
                        className="size-1.5 rounded-full bg-brand-lilac"
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: p * 0.15 }}
                      />
                    ))}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
