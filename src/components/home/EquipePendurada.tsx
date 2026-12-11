'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useVelocity } from 'framer-motion'
import { RefreshCw } from 'lucide-react'

// Equipe pendurada: as fotos das sócias ficam presas num fio, como crachás.
// Balançam com a velocidade da rolagem e com o arrasto do dedo (mola com pouco amortecimento,
// então voltam como pêndulo) e viram ao toque, mostrando quem é no verso.

type Pessoa = { nome: string; foto: string; alt: string; fio: number; verso: string[] }

const pessoas: Pessoa[] = [
  {
    nome: 'Larissa',
    foto: '/images/equipe/larissa-tv.webp',
    alt: 'Larissa, sócia da 4Core, no escritório',
    fio: 28,
    verso: ['Sócia da 4Core', 'Responde o WhatsApp de orçamento', 'Acompanha a instalação na sua empresa'],
  },
  {
    nome: 'Thay',
    foto: '/images/equipe/thay-tv.webp',
    alt: 'Thay, sócia da 4Core, no escritório',
    fio: 64,
    verso: ['Sócia da 4Core', 'Responde o WhatsApp de orçamento', 'Cuida do sistema e do fechamento do ponto'],
  },
]

function Cracha({ pessoa, indice }: { pessoa: Pessoa; indice: number }) {
  const reduzir = useReducedMotion()
  const [virado, setVirado] = useState(false)

  // alvo do balanço: rolagem + arrasto. A mola leva o crachá até lá e passa do ponto, como pêndulo.
  const alvo = useMotionValue(0)
  const giro = useSpring(alvo, { stiffness: 70, damping: 4.5, mass: 0.9 })
  const { scrollY } = useScroll()
  const velocidade = useVelocity(scrollY)
  const arrastando = useRef(false)

  useEffect(() => {
    if (reduzir) return
    const fator = indice === 0 ? 1 : 0.8
    return velocidade.on('change', (v) => {
      alvo.set(Math.max(-9, Math.min(9, (-v / 260) * fator)))
    })
  }, [velocidade, alvo, reduzir, indice])

  // quando a rolagem para, a velocidade não volta sozinha a zero em todo navegador: solta o alvo
  useEffect(() => {
    if (reduzir) return
    let t: ReturnType<typeof setTimeout>
    const solta = alvo.on('change', () => {
      clearTimeout(t)
      t = setTimeout(() => {
        if (!arrastando.current) alvo.set(0)
      }, 90)
    })
    return () => {
      solta()
      clearTimeout(t)
    }
  }, [alvo, reduzir])

  return (
    <div className="flex flex-col items-center">
      <motion.div
        style={{ rotate: reduzir ? 0 : giro, transformOrigin: '50% 0%', touchAction: 'pan-y' }}
        className="flex w-full cursor-grab flex-col items-center active:cursor-grabbing"
        onPanStart={() => {
          arrastando.current = true
        }}
        onPan={(_, info) => {
          if (!reduzir) alvo.set(Math.max(-22, Math.min(22, info.offset.x / 6)))
        }}
        onPanEnd={() => {
          arrastando.current = false
          alvo.set(0)
        }}
        onTap={() => setVirado((v) => !v)}
      >
        {/* fio e presilha */}
        <span aria-hidden className="w-px bg-brand-deep/30" style={{ height: pessoa.fio }} />
        <span aria-hidden className="relative z-10 -mb-2 h-4 w-9 rounded-md bg-brand-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          <span className="absolute inset-x-2 top-1.5 h-1 rounded-full bg-white/25" />
        </span>

        <motion.div
          className="relative aspect-[3/4] w-full [perspective:1000px]"
          whileHover={reduzir ? undefined : { scale: 1.02 }}
        >
          <motion.div
            className="relative size-full [transform-style:preserve-3d]"
            animate={{ rotateY: virado ? 180 : 0 }}
            transition={reduzir ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 18 }}
          >
            {/* frente */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl shadow-[0_24px_50px_-18px_rgba(15,0,34,0.55)] [backface-visibility:hidden]">
              <Image src={pessoa.foto} alt={pessoa.alt} fill sizes="(min-width: 1024px) 260px, 45vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                <span className="text-base font-bold text-white">{pessoa.nome}</span>
                <span className="grid size-7 place-items-center rounded-full bg-white/20 text-white backdrop-blur" aria-hidden>
                  <RefreshCw className="size-3.5" />
                </span>
              </span>
            </div>
            {/* verso */}
            <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-deep p-4 text-white shadow-[0_24px_50px_-18px_rgba(15,0,34,0.55)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <span
                aria-hidden
                className="absolute -top-10 -right-10 size-32 rounded-full opacity-70"
                style={{ background: 'radial-gradient(circle at 35% 30%, #E9DDFF 0, #7B00FF 40%, transparent 70%)' }}
              />
              <span className="relative text-2xl font-bold tracking-[-0.02em]">{pessoa.nome}</span>
              <ul className="relative space-y-2 text-[13px] leading-snug text-white/80">
                {pessoa.verso.map((linha) => (
                  <li key={linha} className="flex gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-lilac" aria-hidden />
                    {linha}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export function EquipePendurada() {
  return (
    <div>
      <div className="relative">
        {/* trilho de onde os fios descem */}
        <span aria-hidden className="absolute inset-x-4 top-0 h-1.5 rounded-full bg-brand-deep/90 shadow-[0_2px_0_rgba(255,255,255,0.4)_inset]" />
        <div className="grid grid-cols-2 gap-4 px-1 pt-1">
          {pessoas.map((p, i) => (
            <Cracha key={p.nome} pessoa={p} indice={i} />
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-text-secondary">Toque na foto para virar</p>
    </div>
  )
}
