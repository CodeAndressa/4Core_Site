'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, FileCheck2, ScanFace, Send, Table2 } from 'lucide-react'

// Ilha do fechamento: uma pílula preta (como a ilha de status do celular) com o relógio em LED
// se abre num painel e mostra o mês sendo fechado. No fim, uma faixa verde varre o botão de
// envio, aparece o check e soltam faíscas. Depois a ilha se fecha e o ciclo recomeça.
// Ideias de: ilha de release que se expande, cartões com LED de matriz de pontos e esfera de vidro.
// Nada de número inventado: só as etapas que a 4Core faz de verdade.

const etapas = [
  { icone: ScanFace, titulo: 'Batida registrada no relógio', detalhe: 'facial, sem papel e sem cartão' },
  { icone: Table2, titulo: 'Espelho de ponto conferido', detalhe: 'faltas, atrasos e horas extras' },
  { icone: FileCheck2, titulo: 'Arquivos da Portaria 671', detalhe: 'AFD e AEJ prontos para fiscalização' },
  { icone: Send, titulo: 'Integrado à sua folha', detalhe: 'sem digitar nada de novo' },
] as const

type Fase = 'pilula' | 'etapas' | 'enviando' | 'pronta'

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']

// ------------------------------------------------------------------ relógio em LED (matriz 5x7)

const FONTE: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '0', '1', '0', '1', '0', '0'],
}

export function RelogioLed({ texto, ponto = 3, piscarDoisPontos = true }: { texto: string; ponto?: number; piscarDoisPontos?: boolean }) {
  const reduzir = useReducedMotion()
  const colunas: { x: number; linhas: string[]; doisPontos: boolean }[] = []
  let x = 0
  for (const c of texto) {
    const linhas = FONTE[c] ?? FONTE['0']
    colunas.push({ x, linhas, doisPontos: c === ':' })
    x += linhas[0].length + 1
  }
  const largura = (x - 1) * ponto
  const altura = 7 * ponto
  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} width={largura} height={altura} aria-hidden className="overflow-visible">
      {colunas.map((col) =>
        col.linhas.map((linha, y) =>
          [...linha].map((bit, i) => {
            const aceso = bit === '1'
            const pisca = aceso && col.doisPontos && piscarDoisPontos && !reduzir
            return (
              <circle
                key={`${col.x}-${y}-${i}`}
                cx={(col.x + i) * ponto + ponto / 2}
                cy={y * ponto + ponto / 2}
                r={ponto * 0.36}
                className={aceso ? `fill-emerald-300 ${pisca ? 'animate-pulse' : ''}` : 'fill-white/[0.07]'}
                style={aceso ? { filter: 'drop-shadow(0 0 2px rgb(110 231 183 / 0.9))' } : undefined}
              />
            )
          }),
        ),
      )}
    </svg>
  )
}

function useHora() {
  const [hora, setHora] = useState('08:00')
  useEffect(() => {
    const atualizar = () => {
      const d = new Date()
      setHora(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`)
    }
    atualizar()
    const t = setInterval(atualizar, 15000)
    return () => clearInterval(t)
  }, [])
  return hora
}

// ------------------------------------------------------------------ faíscas do "pronto"

const FAISCAS = Array.from({ length: 14 }, (_, i) => {
  const angulo = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1)
  const distancia = 46 + (i % 3) * 18
  return { x: Math.cos(angulo) * distancia * 1.8, y: Math.sin(angulo) * distancia * 0.7, cor: i % 3 === 0 ? '#E9DDFF' : i % 3 === 1 ? '#6EE7B7' : '#C084FC' }
})

function Faiscas() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {FAISCAS.map((f, i) => (
        <motion.span
          key={i}
          className="absolute size-1.5 rounded-full"
          style={{ background: f.cor, boxShadow: `0 0 8px ${f.cor}` }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: f.x, y: f.y, opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.02 }}
        />
      ))}
    </span>
  )
}

// ------------------------------------------------------------------ ilha

export function IlhaFechamento() {
  const reduzir = useReducedMotion()
  const hora = useHora()
  const [mes, setMes] = useState('do mês')
  const [faseCiclo, setFase] = useState<Fase>('pilula')
  const [feitasCiclo, setFeitas] = useState(0)
  // com "reduzir movimento", mostra o painel já completo e parado
  const fase: Fase = reduzir ? 'pronta' : faseCiclo
  const feitas = reduzir ? etapas.length : feitasCiclo

  useEffect(() => {
    // nome do mês só no navegador, para o HTML do servidor não divergir na virada do mês
    const t = setTimeout(() => setMes(`de ${MESES[new Date().getMonth()]}`), 0)
    return () => clearTimeout(t)
  }, [])

  // linha do tempo do ciclo
  useEffect(() => {
    if (reduzir) return
    let t: ReturnType<typeof setTimeout>
    if (fase === 'pilula') {
      t = setTimeout(() => {
        setFeitas(0)
        setFase('etapas')
      }, 1600)
    } else if (fase === 'etapas') {
      t = setTimeout(() => {
        if (feitas < etapas.length) setFeitas((n) => n + 1)
        else setFase('enviando')
      }, feitas === 0 ? 700 : 950)
    } else if (fase === 'enviando') {
      t = setTimeout(() => setFase('pronta'), 1400)
    } else {
      t = setTimeout(() => setFase('pilula'), 2600)
    }
    return () => clearTimeout(t)
  }, [fase, feitas, reduzir])

  const aberta = fase !== 'pilula'
  const mola = { type: 'spring' as const, stiffness: 260, damping: 30, mass: 0.9 }

  return (
    <div className="relative">
      {/* foto do equipamento, só em tela grande */}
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

      {/* esfera de vidro com degradê atrás da ilha */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-16 size-56 rounded-full opacity-90 sm:size-64 lg:-left-24"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.55) 0, rgba(255,255,255,0) 22%), radial-gradient(circle at 50% 55%, #5B1BD6 0%, #2A0A6B 45%, #0F0022 75%)',
          boxShadow:
            'inset -18px -24px 50px rgba(255,138,76,0.55), inset 10px 12px 34px rgba(233,221,255,0.25), 0 30px 80px -20px rgba(123,0,255,0.55)',
        }}
      />

      {/* altura reservada: a ilha cresce dentro dela e não empurra a página */}
      <div className="relative flex min-h-[372px] items-start justify-center lg:mt-24 lg:max-w-[440px] lg:justify-start">
        <motion.div
          layout
          transition={mola}
          style={{ borderRadius: aberta ? 30 : 999 }}
          className={`relative overflow-hidden border border-white/10 bg-black/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl ${
            aberta ? 'w-full p-4' : 'w-[272px] px-4 py-3'
          }`}
          role="img"
          aria-label="Exemplo do fechamento do ponto feito pela 4Core: batida registrada, espelho conferido, arquivos da Portaria 671 gerados e integração com a folha."
        >
          {/* cabeçalho: está sempre lá, na pílula e no painel */}
          <motion.div layout="position" transition={mola} className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="relative grid size-2.5 shrink-0 place-items-center">
                <span className={`absolute inset-0 rounded-full ${fase === 'pronta' ? 'bg-emerald-400' : 'bg-brand-lilac'}`} />
                {!reduzir && <span className={`absolute inset-0 animate-ping rounded-full ${fase === 'pronta' ? 'bg-emerald-400' : 'bg-brand-lilac'} opacity-60`} />}
              </span>
              <span className="truncate text-[13px] font-semibold text-white">Ponto {mes}</span>
            </span>
            <RelogioLed texto={hora} />
          </motion.div>

          <AnimatePresence initial={false}>
            {aberta && (
              <motion.div
                key="painel"
                initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -4, filter: 'blur(6px)', transition: { duration: 0.18 } }}
                transition={{ duration: 0.35, delay: 0.12 }}
              >
                <ul className="mt-3.5 space-y-1.5">
                  {etapas.map((etapa, i) => {
                    const feita = i < feitas
                    const atual = i === feitas && fase === 'etapas'
                    const Icone = etapa.icone
                    return (
                      <li
                        key={etapa.titulo}
                        className={`flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors duration-500 ${
                          feita ? 'bg-white/[0.07]' : 'bg-transparent'
                        }`}
                      >
                        <span
                          className={`grid size-8 shrink-0 place-items-center rounded-[10px] transition-colors duration-500 ${
                            feita ? 'bg-brand-vibrant text-white shadow-[0_0_18px_-2px_rgba(123,0,255,0.9)]' : 'bg-white/[0.08] text-white/45'
                          }`}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {feita ? (
                              <motion.span
                                key="ok"
                                initial={reduzir ? false : { scale: 0, rotate: -45 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                              >
                                <Check className="size-4" strokeWidth={3} aria-hidden />
                              </motion.span>
                            ) : (
                              <motion.span key="icone" exit={{ scale: 0 }}>
                                <Icone className="size-4" aria-hidden />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-[13px] font-semibold leading-tight ${feita || atual ? 'text-white' : 'text-white/50'}`}>
                            {etapa.titulo}
                          </span>
                          <span className="block truncate text-[11px] text-white/45">{etapa.detalhe}</span>
                        </span>
                        {atual && !reduzir && (
                          <span className="ml-auto flex gap-1" aria-hidden>
                            {[0, 1, 2].map((p) => (
                              <motion.span
                                key={p}
                                className="size-1 rounded-full bg-brand-lilac"
                                animate={{ opacity: [0.2, 1, 0.2] }}
                                transition={{ duration: 0.8, repeat: Infinity, delay: p * 0.14 }}
                              />
                            ))}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>

                {/* pílula de envio: a faixa verde varre até a folha ficar pronta */}
                <div className="relative mt-3">
                  <div className="relative h-11 overflow-hidden rounded-full border border-white/10 bg-white/[0.05]">
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300"
                      initial={false}
                      animate={{ width: fase === 'enviando' || fase === 'pronta' ? '100%' : `${(feitas / etapas.length) * 22}%` }}
                      transition={{ duration: fase === 'enviando' ? 1.3 : 0.5, ease: [0.65, 0, 0.35, 1] }}
                    />
                    {fase === 'enviando' && !reduzir && (
                      <motion.span
                        aria-hidden
                        className="absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                        initial={{ left: '-20%' }}
                        animate={{ left: '110%' }}
                        transition={{ duration: 1.3, ease: 'easeInOut' }}
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-full items-center justify-center gap-2 text-[13px] font-semibold transition-colors duration-300 ${
                        fase === 'pronta' || fase === 'enviando' ? 'text-emerald-950' : 'text-white/70'
                      }`}
                    >
                      {fase === 'pronta' ? (
                        <>
                          <motion.span
                            initial={reduzir ? false : { scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 600, damping: 16 }}
                            className="grid size-5 place-items-center rounded-full bg-emerald-950 text-emerald-300"
                          >
                            <Check className="size-3" strokeWidth={3.5} aria-hidden />
                          </motion.span>
                          Folha pronta
                        </>
                      ) : fase === 'enviando' ? (
                        'Enviando para a folha'
                      ) : (
                        'Fechando o mês'
                      )}
                    </span>
                  </div>
                  {fase === 'pronta' && !reduzir && <Faiscas />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
