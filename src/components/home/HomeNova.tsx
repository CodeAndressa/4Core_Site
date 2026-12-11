'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin, ShieldCheck, Wrench } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'
import { FaixaRolagem, LinhaQueDesenha, PalavrasSobem, Reveal, TextoQueAcende } from './movimento'
import { IlhaFechamento } from './IlhaFechamento'
import { EquipePendurada } from './EquipePendurada'
import { BotaoBrilho } from './BotaoBrilho'

// Home pensada primeiro para o celular (55% das visitas desde abril/2026, tabela events do Supabase).
// A primeira tela vende sozinha: o que é, para quem, onde, o botão de WhatsApp, quem responde
// e o painel que mostra o trabalho acontecendo.

export const largura = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

export const MENSAGEM_ORCAMENTO =
  'Olá! Quero um orçamento de controle de ponto. Na minha empresa são ___ pessoas batendo ponto.'

export function WhatsAppIcone({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/**
 * Botão principal: WhatsApp com mensagem pronta para orçamento.
 * Usa o Botão Brilho da SoaresLab: pílula com relevo, reflexo que passa sozinho
 * e o ícone do WhatsApp num círculo próprio. Em fundo escuro é lilás; em fundo claro, roxo profundo.
 */
export function BotaoOrcamento({
  origem,
  fundo = 'escuro',
  className = '',
  mensagem = MENSAGEM_ORCAMENTO,
}: {
  origem: string
  mensagem?: string
  fundo?: 'escuro' | 'claro'
  className?: string
}) {
  return (
    <BotaoBrilho
      href={getWhatsAppUrl(mensagem)}
      novaAba
      origem={origem}
      tamanho="grande"
      brilharSozinho
      variante={fundo === 'escuro' ? 'claro' : 'escuro'}
      className={`!pr-2 !pl-6 ${className}`}
    >
      <span className="flex w-full items-center justify-between gap-4">
        <span className="text-[17px]">Pedir orçamento</span>
        <span
          className={`grid size-11 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105 ${
            fundo === 'escuro' ? 'bg-brand-vibrant text-white' : 'bg-white text-brand-vibrant'
          }`}
        >
          <WhatsAppIcone className="size-[22px]" />
        </span>
      </span>
    </BotaoBrilho>
  )
}

/** Fotos redondas de quem responde, para a pessoa saber que fala com gente. */
export function QuemResponde({ claro = false }: { claro?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {['larissa', 'danielle'].map((nome) => (
          <Image
            key={nome}
            src={`/images/equipe/${nome}-avatar.webp`}
            alt=""
            width={40}
            height={40}
            className={`size-10 rounded-full object-cover ring-2 ${claro ? 'ring-white' : 'ring-brand-deep'}`}
            priority
          />
        ))}
      </div>
      <p className={`text-sm leading-snug ${claro ? 'text-text-secondary' : 'text-white/70'}`}>
        Quem responde é a <strong className={claro ? 'text-brand-deep' : 'text-white'}>Larissa</strong> ou a{' '}
        <strong className={claro ? 'text-brand-deep' : 'text-white'}>Danielle</strong>, sócias do comercial.
      </p>
    </div>
  )
}

// ---------------------------------------------------------------- 1. primeira tela

function PrimeiraTela() {
  return (
    <section id="inicio" className="nebula-stage text-white">
      <div className={`${largura} grid gap-8 pt-24 pb-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pt-36 lg:pb-24`}>
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-brand-lilac">
            <MapPin className="size-3.5" aria-hidden /> Curitiba e região · Portaria 671
          </p>

          <h1 className="mt-4 text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
            <PalavrasSobem aoCarregar atraso={0.05}>
              Relógio de ponto instalado, configurado e{' '}
              {/* cor sólida: degradê com bg-clip não pega nas palavras animadas uma a uma */}
              <span className="text-purple-300">ligado à sua folha.</span>
            </PalavrasSobem>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            A 4Core cuida do equipamento, do sistema e do fechamento do ponto todo mês. Você não perde dia
            conferindo planilha.
          </p>

          <div className="mt-6 flex flex-col gap-4">
            <BotaoOrcamento origem="primeira_tela" className="w-full sm:w-auto sm:self-start" />
            <QuemResponde />
          </div>
        </div>

        <IlhaFechamento />
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 2. faixa

function Faixa() {
  return (
    <FaixaRolagem
      className="border-y border-brand-lilac/40 bg-brand-light py-4 text-lg font-semibold text-brand-deep md:text-2xl"
      itens={[
        'Relógio facial',
        'Ponto no celular',
        'Catracas',
        'Controle de acesso',
        'Integração com a folha',
        'Bastão de ronda',
      ]}
    />
  )
}

// ---------------------------------------------------------------- 3. dor

function Dor() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className={largura}>
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">O problema de verdade</p>
        <TextoQueAcende
          className="mt-4 max-w-4xl text-[1.65rem] leading-[1.2] font-bold tracking-[-0.03em] text-brand-deep md:text-5xl"
          texto="O relógio chega numa caixa. O trabalho começa depois: configurar, cadastrar a equipe, gerar os arquivos certos e fechar a folha todo mês. É essa parte que a 4Core faz por você."
          destaque={['4Core', 'faz', 'por', 'você']}
        />
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 4. como funciona

const passos = [
  {
    icone: MapPin,
    titulo: 'Visita técnica',
    texto: 'A gente vai até a empresa, entende a jornada da equipe e indica o equipamento certo. Sem empurrar o mais caro.',
  },
  {
    icone: Wrench,
    titulo: 'Instalação e configuração',
    texto: 'Relógio na parede, equipe cadastrada, regras de horário e banco de horas configurados e ligados à sua folha.',
  },
  {
    icone: ShieldCheck,
    titulo: 'Acompanhamento todo mês',
    texto: 'No fechamento, a gente confere o espelho de ponto com você e deixa os arquivos da Portaria 671 em dia.',
  },
]

export function ComoFunciona({ fundo = 'cinza' }: { fundo?: 'cinza' | 'branco' }) {
  const lista = useRef<HTMLOListElement>(null)
  return (
    <section id="como-funciona" className={`${fundo === 'cinza' ? 'bg-surface-gray' : 'bg-white'} py-16 md:py-24`}>
      <div className={`${largura} grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Como funciona</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
            Do relógio na parede à folha fechada.
          </h2>
          <p className="mt-4 text-base text-text-secondary md:text-lg">
            Um fornecedor só para o equipamento, o sistema e o suporte. Quando algo dá errado, você sabe para quem ligar.
          </p>
        </Reveal>

        <ol ref={lista} className="relative space-y-8">
          <LinhaQueDesenha alvo={lista} />
          {passos.map((passo, i) => {
            const Icone = passo.icone
            return (
              <li key={passo.titulo}>
                <Reveal atraso={i * 0.08} className="relative flex gap-5">
                  <span className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-brand-vibrant text-white ${fundo === 'cinza' ? 'shadow-[0_0_0_6px_var(--color-surface-gray)]' : 'shadow-[0_0_0_6px_white]'}`}>
                    <Icone className="size-5" aria-hidden />
                  </span>
                  <div className="pt-1">
                    <p className="text-xs font-semibold text-brand-vibrant">Passo {i + 1}</p>
                    <h3 className="mt-1 text-xl font-bold text-brand-deep">{passo.titulo}</h3>
                    <p className="mt-2 text-base leading-relaxed text-text-secondary">{passo.texto}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 5. soluções

export const solucoes = [
  {
    nome: 'Relógio de ponto',
    texto: 'Facial, digital, cartão ou QR Code. Certificado para a Portaria 671.',
    imagem: '/images/products/facial-reader.png',
    href: '/solucoes/relogio-de-ponto',
  },
  {
    nome: 'Ponto no celular e na web',
    texto: 'Para quem trabalha fora: batida com localização e foto.',
    imagem: '/images/products/app-mobile.png',
    cheia: true,
    href: '/solucoes/ponto-web',
  },
  {
    nome: 'Catracas',
    texto: 'Entrada controlada na portaria, ligada ao mesmo cadastro do ponto.',
    imagem: '/images/products/catracas.png',
    href: '/solucoes/catracas',
  },
  {
    nome: 'Controle de acesso',
    texto: 'Porta que abre com o rosto, a digital ou o crachá.',
    imagem: '/images/products/facial-term.png',
    href: '/solucoes/controle-de-acesso',
  },
  {
    nome: 'Bastão de ronda',
    texto: 'Comprova que o vigia passou em cada ponto da ronda.',
    imagem: '/images/products/bastao-de-ronda.png',
    href: '/solucoes/bastao-de-ronda',
  },
]

function Solucoes() {
  return (
    <section id="solucoes" className="bg-white py-16 md:py-24">
      <div className={largura}>
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">O que a gente instala</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
              Escolha pelo jeito que a sua equipe trabalha.
            </h2>
          </div>
          <Link
            href="/solucoes"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-vibrant md:inline-flex"
          >
            Ver todas <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>

      {/* carrossel de arrastar: no celular cada cartão ocupa quase a tela e encaixa ao soltar */}
      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:mx-auto lg:max-w-6xl lg:grid lg:grid-cols-3 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        {solucoes.map((s) => (
          // sem animação de entrada aqui: cartão fora da tela ficaria invisível e o próximo não "espiaria" na borda
          <div key={s.nome} className="w-[78vw] max-w-[340px] shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Link
              href={s.href}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-default bg-surface-gray transition-shadow hover:shadow-[var(--shadow-glow)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                <Image
                  src={s.imagem}
                  alt={s.nome}
                  fill
                  sizes="(min-width: 1024px) 340px, 78vw"
                  className={`transition-transform duration-500 group-hover:scale-105 ${
                    'cheia' in s && s.cheia ? 'object-cover' : 'object-contain p-6'
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-brand-deep">{s.nome}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-secondary">{s.texto}</p>
                <span className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-brand-deep">Ver detalhes</span>
                  <span className="grid size-10 place-items-center rounded-full bg-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 group-hover:-rotate-45 group-hover:bg-brand-vibrant">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <p className="mt-2 px-5 text-xs text-text-muted lg:hidden" aria-hidden>
        Arraste para o lado para ver mais
      </p>
    </section>
  )
}

// ---------------------------------------------------------------- 6. antes e depois

const comparacao = [
  { tema: 'Quem configura o relógio', sem: 'Você, com o manual na mão', com: 'A 4Core, na sua empresa' },
  { tema: 'Fechamento do ponto', sem: 'Conferência linha por linha na planilha', com: 'Espelho conferido antes de ir para a folha' },
  { tema: 'Arquivos da Portaria 671', sem: 'Ninguém sabe onde estão', com: 'Gerados e guardados todo mês' },
  { tema: 'Folha de pagamento', sem: 'Horas digitadas de novo', com: 'Ligada ao seu sistema de folha' },
  { tema: 'Quando dá problema', sem: 'Fila de atendimento por e-mail', com: 'WhatsApp direto com o suporte da 4Core' },
]

function AntesDepois() {
  const [com4core, setCom4core] = useState(true)
  const reduzir = useReducedMotion()
  return (
    <section className="nebula-stage py-16 text-white md:py-24">
      <div className={`${largura} max-w-3xl`}>
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Compare</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-5xl">Como fica o seu mês.</h2>
        </Reveal>

        {/* chave de duas posições */}
        <div role="tablist" aria-label="Comparar" className="mt-7 grid grid-cols-2 rounded-2xl bg-white/10 p-1">
          {[
            { valor: false, rotulo: 'Sem a 4Core' },
            { valor: true, rotulo: 'Com a 4Core' },
          ].map((op) => {
            const ativo = com4core === op.valor
            return (
              <button
                key={op.rotulo}
                role="tab"
                aria-selected={ativo}
                onClick={() => setCom4core(op.valor)}
                className={`relative min-h-12 rounded-xl text-sm font-semibold transition-colors ${ativo ? 'text-brand-deep' : 'text-white/70'}`}
              >
                {ativo && (
                  <motion.span
                    layoutId="chave-comparar"
                    className="absolute inset-0 rounded-xl bg-white"
                    transition={reduzir ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{op.rotulo}</span>
              </button>
            )
          })}
        </div>

        <ul className="mt-6 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.04]">
          {comparacao.map((linha, i) => (
            <li key={linha.tema} className="px-5 py-4">
              <p className="text-xs font-medium text-white/50">{linha.tema}</p>
              <div className="relative mt-1 min-h-6 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={com4core ? 'com' : 'sem'}
                    // onda de distorção: o texto chega desfocado, com franja de cor (vermelho e ciano
                    // deslocados) que se fecha, linha por linha, como uma onda descendo a lista
                    initial={
                      reduzir
                        ? false
                        : {
                            y: com4core ? 14 : -14,
                            opacity: 0,
                            filter: 'blur(8px)',
                            textShadow: '-6px 0 rgba(255,60,120,0.9), 6px 0 rgba(34,211,238,0.9)',
                          }
                    }
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)', textShadow: '0px 0 rgba(255,60,120,0), 0px 0 rgba(34,211,238,0)' }}
                    exit={
                      reduzir
                        ? undefined
                        : {
                            y: com4core ? -14 : 14,
                            opacity: 0,
                            filter: 'blur(8px)',
                            textShadow: '6px 0 rgba(255,60,120,0.9), -6px 0 rgba(34,211,238,0.9)',
                            transition: { duration: 0.22, delay: i * 0.05 },
                          }
                    }
                    transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className={`text-base font-semibold ${com4core ? 'text-white' : 'text-white/60 line-through decoration-white/30'}`}
                  >
                    {com4core ? linha.com : linha.sem}
                  </motion.p>
                </AnimatePresence>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 7. quem atende

function QuemAtende() {
  return (
    <section id="quem-atende" className="bg-white py-16 md:py-24">
      <div className={`${largura} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <Reveal>
          <EquipePendurada />
        </Reveal>
        <Reveal atraso={0.1}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Quem atende</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
            Quatro sócias, cada uma cuidando de uma parte.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
            A 4Core é uma empresa de Curitiba tocada pelas sócias: comercial, suporte e TI. Você não cai numa central: fala com quem
            conhece o seu relógio, a sua equipe e o jeito que a sua empresa fecha o ponto.
          </p>
          <div className="mt-6">
            <QuemResponde claro />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 8. dúvidas

const duvidas = [
  {
    p: 'Quanto custa?',
    r: 'Depende de quantas pessoas batem ponto e do equipamento. Mande no WhatsApp o número de funcionários e a gente responde com o valor.',
  },
  {
    p: 'Vocês vendem o relógio ou só o sistema?',
    r: 'Os dois. A 4Core fornece o relógio (facial, digital, cartão ou QR Code), o sistema de ponto e faz a instalação e a configuração.',
  },
  {
    p: 'Está de acordo com a Portaria 671?',
    r: 'Sim. Os relógios são certificados e o sistema gera os arquivos AFD e AEJ que a Portaria 671 pede.',
  },
  {
    p: 'Funciona com o meu sistema de folha?',
    r: 'O sistema exporta para os sistemas de folha mais usados, como TOTVS, Senior, Alterdata e Domínio. Na visita técnica a gente confere o seu.',
  },
  {
    p: 'E quem trabalha fora da empresa?',
    r: 'Tem o ponto pelo celular, com localização e foto, que cai no mesmo sistema do relógio.',
  },
]

function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0)
  const reduzir = useReducedMotion()
  return (
    <section id="duvidas" className="bg-surface-gray py-16 md:py-24">
      <div className={`${largura} max-w-3xl`}>
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Dúvidas</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">Perguntas de quem está escolhendo.</h2>
        </Reveal>
        <div className="mt-8 space-y-3">
          {duvidas.map((d, i) => {
            const estaAberta = aberta === i
            return (
              <div key={d.p} className="rounded-2xl border border-border-default bg-white">
                <button
                  onClick={() => setAberta(estaAberta ? null : i)}
                  aria-expanded={estaAberta}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-base font-semibold text-brand-deep">{d.p}</span>
                  <motion.span animate={{ rotate: estaAberta ? 180 : 0 }} transition={{ duration: reduzir ? 0 : 0.25 }}>
                    <ChevronDown className="size-5 text-brand-vibrant" aria-hidden />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {estaAberta && (
                    <motion.div
                      initial={reduzir ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduzir ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-base leading-relaxed text-text-secondary">{d.r}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 9. chamada final

export function ChamadaFinal({
  titulo = 'Conta quantas pessoas batem ponto. A gente responde com o orçamento.',
  mensagem = MENSAGEM_ORCAMENTO,
}: {
  titulo?: string
  mensagem?: string
}) {
  return (
    <section id="chamada-final" className="nebula-stage py-20 text-white md:py-28">
      <div className={`${largura} max-w-3xl text-center`}>
        <h2 className="text-3xl font-bold tracking-[-0.03em] text-balance md:text-5xl">
          <PalavrasSobem>{titulo}</PalavrasSobem>
        </h2>
        <p className="mt-4 text-base text-white/70 md:text-lg">Atendimento em Curitiba e região metropolitana.</p>
        <div className="mt-8 flex flex-col items-center gap-5">
          <BotaoOrcamento origem="chamada_final" mensagem={mensagem} className="w-full sm:w-auto" />
          <QuemResponde />
        </div>
      </div>
    </section>
  )
}

export function HomeNova() {
  return (
    <>
      <PrimeiraTela />
      <Faixa />
      <Dor />
      <ComoFunciona />
      <Solucoes />
      <AntesDepois />
      <QuemAtende />
      <Duvidas />
      <ChamadaFinal />
    </>
  )
}
