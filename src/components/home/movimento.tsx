'use client'

import {
  Children,
  cloneElement,
  isValidElement,
  useRef,
  type ReactElement,
  type ReactNode,
  Fragment,
} from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion'

// Peças de movimento da home. Todas respeitam "reduzir movimento" do sistema: nesse caso ficam paradas.

const suave = [0.22, 1, 0.36, 1] as const

/** Título que entra palavra por palavra, cada uma subindo por trás de uma máscara. */
export function PalavrasSobem({
  children,
  atraso = 0,
  aoCarregar = false,
}: {
  children: ReactNode
  atraso?: number
  aoCarregar?: boolean
}) {
  const reduzir = useReducedMotion()
  if (reduzir) return <>{children}</>
  const contador = { i: 0 }

  const palavra = (texto: string, chave: string) => {
    const i = contador.i++
    const anima = aoCarregar
      ? { animate: { y: '0%' } }
      : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-40px' } }
    return (
      <span key={chave} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
        <motion.span
          className="inline-block will-change-transform"
          initial={{ y: '108%' }}
          {...anima}
          transition={{ duration: 0.7, delay: atraso + i * 0.035, ease: suave }}
        >
          {texto}
        </motion.span>
      </span>
    )
  }

  const montar = (no: ReactNode, prefixo: string): ReactNode =>
    Children.toArray(no).map((filho, k) => {
      const chave = `${prefixo}-${k}`
      if (typeof filho === 'string' || typeof filho === 'number') {
        return String(filho)
          .split(/(\s+)/)
          .map((parte, j) => (/^\s+$/.test(parte) ? ' ' : parte ? palavra(parte, `${chave}-${j}`) : null))
      }
      if (isValidElement<{ children?: ReactNode }>(filho)) {
        return cloneElement(
          filho as ReactElement<{ children?: ReactNode }>,
          { key: chave },
          montar(filho.props.children, chave)
        )
      }
      return filho
    })

  return <>{montar(children, 'p')}</>
}

/** Bloco que sobe e aparece quando entra na tela. */
export function Reveal({
  children,
  atraso = 0,
  className = '',
}: {
  children: ReactNode
  atraso?: number
  className?: string
}) {
  const reduzir = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduzir ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: atraso, ease: suave }}
    >
      {children}
    </motion.div>
  )
}

/** Frase grande que vai "acendendo" palavra por palavra conforme a pessoa rola. */
export function TextoQueAcende({
  texto,
  destaque = [],
  className = '',
}: {
  texto: string
  destaque?: string[]
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const palavras = texto.split(' ')
  return (
    <p ref={ref} className={className}>
      {/* espaço de verdade entre as palavras: só margem fazia o Google e o leitor de tela lerem tudo grudado */}
      {palavras.map((p, i) => (
        <Fragment key={i}>
          <Palavra
            progresso={scrollYProgress}
            faixa={[i / palavras.length, (i + 1) / palavras.length]}
            parada={!!reduzir}
            realce={destaque.includes(p.replace(/[.,:!?]/g, ''))}
          >
            {p}
          </Palavra>{' '}
        </Fragment>
      ))}
    </p>
  )
}

function Palavra({
  children,
  progresso,
  faixa,
  parada,
  realce,
}: {
  children: string
  progresso: MotionValue<number>
  faixa: [number, number]
  parada: boolean
  realce: boolean
}) {
  const opacidade = useTransform(progresso, faixa, parada ? [1, 1] : [0.15, 1])
  return (
    <motion.span
      style={{ opacity: opacidade }}
      className={`inline-block ${realce ? 'text-brand-vibrant' : ''}`}
    >
      {children}
    </motion.span>
  )
}

/** Faixa de palavras que corre sozinha e acelera (ou inverte) com a velocidade da rolagem. */
export function FaixaRolagem({ itens, className = '' }: { itens: string[]; className?: string }) {
  const reduzir = useReducedMotion()
  const { scrollY } = useScroll()
  const velocidade = useVelocity(scrollY)
  const fator = useSpring(useTransform(velocidade, [-2000, 0, 2000], [-4, 0, 4], { clamp: false }), {
    damping: 50,
    stiffness: 300,
  })
  const base = useMotionValue(0)
  const direcao = useRef(1)
  const x = useTransform(base, (v) => `${v}%`)

  useAnimationFrame((_, dt) => {
    if (reduzir) return
    const f = fator.get()
    if (f < 0) direcao.current = -1
    else if (f > 0) direcao.current = 1
    let n = base.get() - direcao.current * (dt / 1000) * 2.2 * (1 + Math.abs(f))
    if (n <= -50) n += 50
    if (n > 0) n -= 50
    base.set(n)
  })

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <motion.div className="flex w-max whitespace-nowrap will-change-transform" style={{ x }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {[...itens, ...itens].map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className="px-5 md:px-8">{t}</span>
                <span className="size-2 rounded-full bg-brand-vibrant md:size-2.5" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/** Linha vertical que se desenha conforme a seção passa pela tela (usada na linha do tempo). */
export function LinhaQueDesenha({ alvo }: { alvo: React.RefObject<HTMLElement | null> }) {
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: alvo, offset: ['start 0.7', 'end 0.6'] })
  const escala = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <div aria-hidden className="absolute top-2 bottom-2 left-[19px] w-px bg-brand-lilac/60">
      <motion.div
        className="h-full w-px origin-top bg-brand-vibrant"
        style={{ scaleY: reduzir ? 1 : escala }}
      />
    </div>
  )
}
