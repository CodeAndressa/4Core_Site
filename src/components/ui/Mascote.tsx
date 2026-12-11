'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Mascote do chat: personagem feito de três blocos em degrau (como o "core" empilhado),
// com olhos simples. Pisca, segue o ponteiro com o olhar e muda de cara:
// "normal" esperando, "pensando" enquanto o chat responde, "feliz" quando dá certo.
// Desenho próprio, só em SVG, nas cores da 4Core.

export type Humor = 'normal' | 'pensando' | 'feliz'

export function Mascote({
  humor = 'normal',
  tamanho = 48,
  seguirPonteiro = true,
  className = '',
}: {
  humor?: Humor
  tamanho?: number
  seguirPonteiro?: boolean
  className?: string
}) {
  const reduzir = useReducedMotion()
  const ref = useRef<SVGSVGElement>(null)
  const [olhar, setOlhar] = useState({ x: 0, y: 0 })
  const [piscando, setPiscando] = useState(false)
  const id = useId().replace(/:/g, '')

  // olhos seguem o ponteiro (mouse ou dedo)
  useEffect(() => {
    if (!seguirPonteiro || reduzir) return
    const mover = (e: PointerEvent) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy) || 1
      const f = Math.min(1, d / 220)
      setOlhar({ x: (dx / d) * 2.4 * f, y: (dy / d) * 1.8 * f })
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => window.removeEventListener('pointermove', mover)
  }, [seguirPonteiro, reduzir])

  // piscada em intervalo irregular
  useEffect(() => {
    if (reduzir) return
    let t: ReturnType<typeof setTimeout>
    const agenda = () => {
      t = setTimeout(() => {
        setPiscando(true)
        setTimeout(() => setPiscando(false), 140)
        agenda()
      }, 2200 + Math.random() * 2600)
    }
    agenda()
    return () => clearTimeout(t)
  }, [reduzir])

  const pupila = humor === 'pensando' ? { x: 1.8, y: -2 } : olhar
  const topo = humor === 'feliz' ? '#6EE7B7' : '#E9DDFF'

  return (
    <motion.svg
      ref={ref}
      viewBox="0 0 64 64"
      width={tamanho}
      height={tamanho}
      aria-hidden
      className={className}
      animate={
        reduzir
          ? undefined
          : humor === 'feliz'
            ? { y: [0, -5, 0, -3, 0], rotate: [0, -4, 4, 0] }
            : humor === 'pensando'
              ? { rotate: [0, -3, 0] }
              : { y: [0, -1.5, 0] }
      }
      transition={
        humor === 'normal'
          ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          : { duration: humor === 'feliz' ? 0.9 : 1.6, repeat: humor === 'pensando' ? Infinity : 0, ease: 'easeInOut' }
      }
    >
      <defs>
        <linearGradient id={`m-corpo-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B2BFF" />
          <stop offset="1" stopColor="#5B00C2" />
        </linearGradient>
        <linearGradient id={`m-base-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A2AA8" />
          <stop offset="1" stopColor="#2E1478" />
        </linearGradient>
      </defs>

      {/* blocos em degrau */}
      <rect x="6" y="44" width="52" height="16" rx="5" fill={`url(#m-base-${id})`} />
      <rect x="6" y="44" width="52" height="2.5" rx="1.2" fill="#fff" opacity="0.18" />
      <rect x="10" y="20" width="44" height="28" rx="7" fill={`url(#m-corpo-${id})`} />
      <rect x="10" y="20" width="44" height="3" rx="1.5" fill="#fff" opacity="0.22" />
      <motion.rect
        x="22"
        y="6"
        width="22"
        height="16"
        rx="5"
        animate={{ fill: topo }}
        transition={{ duration: 0.4 }}
      />
      {/* antena-luz no bloco de cima */}
      <circle cx="38" cy="11" r="2" fill="#7B00FF" opacity={humor === 'pensando' ? 1 : 0.55}>
        {humor === 'pensando' && !reduzir && <animate attributeName="opacity" values="0.3;1;0.3" dur="0.8s" repeatCount="indefinite" />}
      </circle>

      {/* olhos */}
      {humor === 'feliz' ? (
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M20 35 q4 -5 8 0" />
          <path d="M36 35 q4 -5 8 0" />
        </g>
      ) : (
        <g>
          {[24, 40].map((cx) => (
            <g key={cx}>
              <motion.rect
                x={cx - 5}
                y={28}
                width={10}
                height={12}
                rx={4}
                fill="#fff"
                style={{ originY: '34px', transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={{ scaleY: piscando ? 0.12 : 1 }}
                transition={{ duration: 0.08 }}
              />
              {!piscando && (
                <motion.circle
                  cx={cx}
                  cy={34}
                  r={2.6}
                  fill="#0F0022"
                  animate={{ cx: cx + pupila.x, cy: 34 + pupila.y }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                />
              )}
            </g>
          ))}
        </g>
      )}
    </motion.svg>
  )
}
