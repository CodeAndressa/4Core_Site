'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertTriangle, ArrowRight, Check, ChevronRight } from 'lucide-react'
import type { Solution, SolutionVariant } from '@/data/solutions'
import { FaixaRolagem, PalavrasSobem, Reveal, TextoQueAcende } from '@/components/home/movimento'
import { BotaoOrcamento, ChamadaFinal, ComoFunciona, QuemResponde, largura } from '@/components/home/HomeNova'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'

// Página de solução e de modelo (variante) na mesma linguagem da home: celular primeiro,
// primeira tela que já vende, ficha técnica em vidro escuro, abas no lugar de 5 blocos empilhados
// e chamada final com mensagem pronta do produto. Os textos vêm de src/data/solutions.ts.

type Props = {
  solucao: Solution
  variante?: SolutionVariant
  /** link da página da solução, para a variante voltar e para montar o link dos modelos */
  basePath?: string
  /** título da seção de modelos (ex.: "Escolha a tecnologia de identificação") */
  tituloModelos?: string
}

function mensagemDoProduto(nome: string) {
  return `Olá! Quero um orçamento de ${nome}. Na minha empresa são ___ pessoas.`
}

// ---------------------------------------------------------------- primeira tela

function Topo({ solucao, variante, basePath }: Props) {
  const nome = variante ? variante.name : solucao.name
  const frase = variante ? variante.shortDescription : solucao.tagline
  const imagem = variante ? variante.image : solucao.image
  const produto = variante ? `${solucao.name} (${variante.name})` : solucao.name

  return (
    <section id="inicio" className="nebula-stage text-white">
      <div className={`${largura} grid gap-8 pt-24 pb-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pt-36 lg:pb-24`}>
        <div>
          <nav aria-label="Você está em" className="flex flex-wrap items-center gap-1 text-xs text-white/60">
            <Link href="/solucoes" className="rounded-full px-2 py-1 hover:bg-white/10 hover:text-white">
              Soluções
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            {variante && basePath ? (
              <>
                <Link href={basePath} className="rounded-full px-2 py-1 hover:bg-white/10 hover:text-white">
                  {solucao.name}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </>
            ) : null}
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-medium text-brand-lilac">
              {solucao.categoryLabel}
            </span>
          </nav>

          {variante && <p className="mt-5 text-sm font-semibold text-white/60">{solucao.name}</p>}
          <h1
            className={`${variante ? 'mt-1' : 'mt-5'} text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.4rem]`}
          >
            <PalavrasSobem aoCarregar atraso={0.05}>
              {nome}
            </PalavrasSobem>
          </h1>

          <p className="mt-4 max-w-xl text-lg leading-snug font-semibold text-purple-300">{frase}</p>
          <p className="mt-3 line-clamp-4 max-w-xl text-base leading-relaxed text-white/65">{solucao.description}</p>

          <div className="mt-6 flex flex-col gap-4">
            <BotaoOrcamento
              origem="primeira_tela_solucao"
              mensagem={mensagemDoProduto(produto)}
              className="w-full sm:w-auto sm:self-start"
            />
            <QuemResponde />
          </div>
        </div>

        <Vitrine imagem={imagem} nome={nome} specs={solucao.specs} />
      </div>
    </section>
  )
}

/** Foto do produto num painel claro, com a ficha técnica em vidro escuro por cima (como a ilha da home). */
function Vitrine({ imagem, nome, specs }: { imagem: string; nome: string; specs: Solution['specs'] }) {
  const reduzir = useReducedMotion()
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-8 -right-10 size-48 rounded-full opacity-90 sm:size-60"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.55) 0, rgba(255,255,255,0) 22%), radial-gradient(circle at 50% 55%, #5B1BD6 0%, #2A0A6B 45%, #0F0022 75%)',
          boxShadow:
            'inset -18px -24px 50px rgba(255,138,76,0.55), inset 10px 12px 34px rgba(233,221,255,0.25), 0 30px 80px -20px rgba(123,0,255,0.55)',
        }}
      />
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 24, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.25 }}
        className="relative overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
      >
        <div className="relative aspect-[4/3]">
          <Image src={imagem} alt={nome} fill priority sizes="(min-width: 1024px) 520px, 92vw" className="object-contain p-6" />
        </div>
      </motion.div>

      <motion.dl
        initial={reduzir ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="relative mx-3 -mt-10 rounded-[24px] border border-white/10 bg-black/80 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="relative grid size-2.5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-emerald-400" />
            {!reduzir && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />}
          </span>
          <span className="text-[11px] font-semibold tracking-[0.16em] text-white/60 uppercase">Ficha técnica</span>
        </div>
        <div className="divide-y divide-white/[0.07]">
          {specs.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 py-2">
              <dt className="shrink-0 text-xs text-white/50">{s.label}</dt>
              <dd className="text-right text-[13px] font-semibold text-white">{s.value}</dd>
            </div>
          ))}
        </div>
      </motion.dl>
    </div>
  )
}

// ---------------------------------------------------------------- problema e como a 4Core resolve

function Problema({ solucao }: { solucao: Solution }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className={`${largura} grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16`}>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">O problema</p>
          <TextoQueAcende
            className="mt-4 text-[1.5rem] leading-[1.25] font-bold tracking-[-0.03em] text-brand-deep md:text-4xl"
            texto={solucao.problem}
          />
        </div>
        <Reveal>
          <div className="rounded-[28px] bg-brand-deep p-6 text-white shadow-[0_24px_60px_-24px_rgba(15,0,34,0.7)]">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Como a 4Core resolve</p>
            <p className="mt-3 text-base leading-relaxed text-white/85">{solucao.solution}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- destaques da variante

function Destaques({ variante }: { variante: SolutionVariant }) {
  return (
    <section className="bg-surface-gray py-16 md:py-24">
      <div className={largura}>
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Por que este modelo</p>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">{variante.name}</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {variante.highlights.map((h, i) => (
            <li key={h}>
              <Reveal atraso={i * 0.06} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_1px_0_rgba(15,0,34,0.04)]">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-vibrant text-white">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                <span className="pt-0.5 text-[15px] font-semibold text-brand-deep">{h}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- modelos (carrossel de arrastar)

const COLUNAS: Record<number, string> = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

function Modelos({
  variantes,
  basePath,
  titulo,
  atual,
}: {
  variantes: SolutionVariant[]
  basePath: string
  titulo: string
  atual?: string
}) {
  const lista = variantes.filter((v) => v.slug !== atual)
  if (lista.length === 0) return null
  return (
    <section className="bg-white py-16 md:py-24">
      <div className={largura}>
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">{atual ? 'Outros modelos' : 'Modelos'}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">{titulo}</h2>
      </div>
      <div
        className={`mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:mx-auto lg:grid lg:max-w-[1760px] lg:px-12 xl:px-16 ${COLUNAS[Math.min(lista.length, 4)]} lg:overflow-visible`}
      >
        {lista.map((v) => (
          <div key={v.slug} className="w-[78vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Link
              href={`${basePath}/${v.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/[0.06] bg-surface-gray transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(15,0,34,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                <Image
                  src={v.image}
                  alt={v.name}
                  fill
                  sizes="(min-width: 1024px) 280px, 78vw"
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-brand-deep">{v.name}</h3>
                <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-text-secondary">{v.shortDescription}</p>
                <span className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-sm font-semibold text-brand-deep">Ver modelo</span>
                  <span className="grid size-10 place-items-center rounded-full bg-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 group-hover:-rotate-45 group-hover:bg-brand-vibrant">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
      {lista.length > 1 && <p className="mt-2 px-5 text-xs text-text-secondary sm:px-8 lg:hidden">Arraste para o lado para ver mais</p>}
    </section>
  )
}

// ---------------------------------------------------------------- abas: para quem, quando, o que resolve, benefícios

function NaPratica({ solucao }: { solucao: Solution }) {
  const reduzir = useReducedMotion()
  const abas = [
    { id: 'quem', rotulo: 'Para quem é', itens: solucao.forWho },
    { id: 'quando', rotulo: 'Quando usar', itens: solucao.whenToUse },
    { id: 'resolve', rotulo: 'O que resolve', itens: solucao.problemsSolved },
    { id: 'ganhos', rotulo: 'Benefícios', itens: solucao.benefits },
  ].filter((a) => a.itens.length > 0)
  const [ativa, setAtiva] = useState(abas[0]?.id)
  const atual = abas.find((a) => a.id === ativa) ?? abas[0]
  if (!atual) return null

  return (
    <section className="nebula-stage py-16 text-white md:py-24">
      <div className={largura}>
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Na prática</p>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-5xl">É para a sua empresa?</h2>

        <div role="tablist" aria-label="Detalhes da solução" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {abas.map((a) => {
            const on = a.id === atual.id
            return (
              <button
                key={a.id}
                role="tab"
                aria-selected={on}
                onClick={() => setAtiva(a.id)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  on ? 'text-brand-deep' : 'text-white/70 hover:text-white'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="aba-solucao"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                {!on && <span className="absolute inset-0 rounded-full border border-white/15" />}
                <span className="relative">{a.rotulo}</span>
              </button>
            )
          })}
        </div>

        <div role="tabpanel" className="mt-6 min-h-[18rem] rounded-[28px] border border-white/10 bg-white/[0.04] p-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={atual.id}
              initial={reduzir ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduzir ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
              className="divide-y divide-white/[0.07]"
            >
              {atual.itens.map((item, i) => (
                <motion.li
                  key={item}
                  initial={reduzir ? false : { opacity: 0, y: 10, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3 px-3 py-3.5"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-vibrant text-white shadow-[0_0_16px_-2px_rgba(123,0,255,0.9)]">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[15px] leading-snug text-white/90">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- risco

function Risco({ texto }: { texto: string }) {
  return (
    <section className="bg-white pt-16 md:pt-24">
      <div className={largura}>
        <Reveal>
          <div className="flex gap-4 rounded-[28px] border border-amber-200 bg-amber-50 p-5 md:p-7">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-amber-400/20 text-amber-700">
              <AlertTriangle className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-amber-800 uppercase">Se ficar como está</p>
              <p className="mt-1.5 text-base leading-relaxed text-amber-950">{texto}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- página

export function PaginaSolucao({ solucao, variante, basePath, tituloModelos }: Props) {
  const base = basePath ?? `/solucoes/${solucao.slug}`
  const produto = variante ? `${solucao.name} (${variante.name})` : solucao.name
  return (
    <>
      <Topo solucao={solucao} variante={variante} basePath={base} />
      {solucao.applications.length > 0 && (
        <div className="border-y border-black/[0.06] bg-white py-4">
          <FaixaRolagem itens={solucao.applications} />
        </div>
      )}
      {variante && <Destaques variante={variante} />}
      <Problema solucao={solucao} />
      {solucao.variants && solucao.variants.length > 0 && (
        <Modelos
          variantes={solucao.variants}
          basePath={base}
          atual={variante?.slug}
          titulo={tituloModelos ?? 'Escolha o modelo certo para a sua operação.'}
        />
      )}
      <NaPratica solucao={solucao} />
      <Risco texto={solucao.risk} />
      {/* os passos falam de relógio e folha: só nas páginas de controle de jornada */}
      {solucao.category === 'controle-de-jornada' && <ComoFunciona fundo="branco" />}
      <ChamadaFinal
        titulo={`Quer ${variante ? 'este modelo' : 'isso'} na sua empresa? Conta quantas pessoas são.`}
        mensagem={mensagemDoProduto(produto)}
      />
      <BarraWhatsApp mensagem={mensagemDoProduto(produto)} />
    </>
  )
}
