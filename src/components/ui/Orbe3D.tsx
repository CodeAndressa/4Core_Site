'use client'

import { useEffect, useRef } from 'react'

// Esfera 3D de pontos girando, com dois anéis em órbita e um pulso de luz correndo em cada anel
// (a "batida" indo para a folha). Desenhada em canvas puro, sem biblioteca 3D, para não pesar
// o carregamento no celular. Segue o ponteiro de leve, para quando sai da tela e respeita
// "reduzir movimento" (desenha um quadro parado).

type Props = {
  className?: string
  /** quantidade de pontos da esfera no computador (no celular usa ~55%) */
  pontos?: number
}

type P3 = { x: number; y: number; z: number }

function esferaFibonacci(n: number): P3[] {
  const lista: P3[] = []
  const ouro = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = ouro * i
    lista.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r })
  }
  return lista
}

function anel(n: number, raio: number, inclX: number, inclZ: number): P3[] {
  const lista: P3[] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    let x = Math.cos(a) * raio
    let y = 0
    let z = Math.sin(a) * raio
    // inclina o anel
    const y1 = y * Math.cos(inclX) - z * Math.sin(inclX)
    const z1 = y * Math.sin(inclX) + z * Math.cos(inclX)
    y = y1
    z = z1
    const x2 = x * Math.cos(inclZ) - y * Math.sin(inclZ)
    const y2 = x * Math.sin(inclZ) + y * Math.cos(inclZ)
    x = x2
    y = y2
    lista.push({ x, y, z })
  }
  return lista
}

export function Orbe3D({ className = '', pontos = 720 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const celular = window.matchMedia('(max-width: 767px)').matches
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const esfera = esferaFibonacci(Math.round(pontos * (celular ? 0.55 : 1)))
    const aneis = [anel(140, 1.42, 1.15, 0.35), anel(120, 1.22, 1.35, -0.6)]

    let largura = 0
    let altura = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const medir = () => {
      const r = canvas.getBoundingClientRect()
      largura = r.width
      altura = r.height
      canvas.width = Math.round(largura * dpr)
      canvas.height = Math.round(altura * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(canvas)

    // ponteiro: inclina a esfera alguns graus, com suavização
    const alvo = { x: 0, y: 0 }
    const atual = { x: 0, y: 0 }
    const mover = (e: PointerEvent) => {
      alvo.x = (e.clientX / window.innerWidth - 0.5) * 0.5
      alvo.y = (e.clientY / window.innerHeight - 0.5) * 0.35
    }
    window.addEventListener('pointermove', mover, { passive: true })

    const projetar = (p: P3, rotY: number, rotX: number) => {
      const cy = Math.cos(rotY)
      const sy = Math.sin(rotY)
      const x1 = p.x * cy + p.z * sy
      const z1 = -p.x * sy + p.z * cy
      const cx = Math.cos(rotX)
      const sx = Math.sin(rotX)
      const y2 = p.y * cx - z1 * sx
      const z2 = p.y * sx + z1 * cx
      const raio = Math.min(largura, altura) * 0.34
      const dist = 3.2
      const escala = dist / (dist - z2)
      return { x: largura / 2 + x1 * raio * escala, y: altura / 2 + y2 * raio * escala, z: z2, escala }
    }

    let quadro = 0
    let visivel = true
    let t0 = performance.now()

    const desenhar = (agora: number) => {
      const t = (agora - t0) / 1000
      atual.x += (alvo.x - atual.x) * 0.05
      atual.y += (alvo.y - atual.y) * 0.05
      const rotY = t * 0.18 + atual.x
      const rotX = -0.32 + atual.y

      ctx.clearRect(0, 0, largura, altura)

      // pontos da esfera: os da frente maiores e mais claros
      for (const p of esfera) {
        const q = projetar(p, rotY, rotX)
        const prof = (q.z + 1) / 2 // 0 atrás, 1 na frente
        const tam = (0.55 + prof * 1.25) * q.escala * (celular ? 0.9 : 1)
        const alfa = 0.12 + prof * 0.78
        // atrás: violeta; frente: lilás quase branco
        const r = Math.round(123 + prof * 110)
        const g = Math.round(40 + prof * 170)
        const b = 255
        ctx.fillStyle = `rgba(${r},${g},${b},${alfa})`
        ctx.beginPath()
        ctx.arc(q.x, q.y, tam, 0, Math.PI * 2)
        ctx.fill()
      }

      // anéis em órbita, com um pulso verde correndo (o dado chegando na folha)
      aneis.forEach((pontosAnel, idx) => {
        const giro = t * (idx === 0 ? 0.35 : -0.28)
        const pulso = ((t * (idx === 0 ? 0.22 : 0.17)) % 1) * pontosAnel.length
        pontosAnel.forEach((p, i) => {
          const q = projetar(p, rotY + giro, rotX)
          const prof = (q.z + 1.42) / 2.84
          let d = Math.abs(i - pulso)
          d = Math.min(d, pontosAnel.length - d)
          const brilho = Math.max(0, 1 - d / 10)
          const alfa = 0.1 + prof * 0.35 + brilho * 0.6
          ctx.fillStyle =
            brilho > 0.05 ? `rgba(110,231,183,${Math.min(1, alfa)})` : `rgba(223,204,255,${alfa})`
          ctx.beginPath()
          ctx.arc(q.x, q.y, (0.7 + brilho * 1.6) * q.escala, 0, Math.PI * 2)
          ctx.fill()
        })
      })

      if (!reduzir && visivel) quadro = requestAnimationFrame(desenhar)
    }

    // só anima enquanto aparece na tela
    const io = new IntersectionObserver(([e]) => {
      const antes = visivel
      visivel = e.isIntersecting
      if (visivel && !antes && !reduzir) {
        cancelAnimationFrame(quadro)
        quadro = requestAnimationFrame(desenhar)
      }
    })
    io.observe(canvas)

    t0 = performance.now()
    quadro = requestAnimationFrame(desenhar)

    return () => {
      cancelAnimationFrame(quadro)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', mover)
    }
  }, [pontos])

  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {/* brilho difuso atrás dos pontos */}
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(123,0,255,0.45)_0%,rgba(123,0,255,0.12)_45%,transparent_70%)] blur-2xl" />
      <canvas ref={ref} className="relative size-full" />
    </div>
  )
}
