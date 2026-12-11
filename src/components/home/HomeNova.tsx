'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Cloud, MapPin, MessageCircle, Package, Plus, ScanFace, ShieldCheck, Smartphone, Wrench } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'
import { duvidas } from '@/data/duvidas'
import { LinhaQueDesenha, PalavrasSobem, Reveal } from './movimento'
import { IlhaFechamento } from './IlhaFechamento'
import { BotaoBrilho } from './BotaoBrilho'

// Home pensada primeiro para o celular (55% das visitas desde abril/2026, tabela events do Supabase).
// A primeira tela vende sozinha: o que é, para quem, onde, o botão de WhatsApp, quem responde
// e o painel que mostra o trabalho acontecendo.

// largura de todo o site (o cabeçalho e o rodapé usam a mesma, via Container)
export const largura = 'mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16'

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
      <p className={`text-sm leading-snug ${claro ? 'text-text-secondary' : 'text-white/70'}`}>
        Quem responde é a <strong className={claro ? 'text-brand-deep' : 'text-white'}>Larissa</strong> ou a{' '}
        <strong className={claro ? 'text-brand-deep' : 'text-white'}>Danielle</strong>, do comercial.
      </p>
    </div>
  )
}

// ---------------------------------------------------------------- 1. primeira tela

function PrimeiraTela() {
  return (
    <section id="inicio" className="nebula-stage text-white">
      <div className={`${largura} grid gap-8 pt-24 pb-14 lg:min-h-svh lg:grid-cols-[1.15fr_1fr] lg:content-center lg:items-center lg:gap-14 lg:pt-28 lg:pb-10`}>
        {/* min-w-0: sem isso a fila de atalhos alarga a coluna e corta o texto no celular */}
        <div className="relative z-10 min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-brand-lilac">
            <MapPin className="size-3.5" aria-hidden /> Sede em Curitiba · Portaria 671
          </p>

          <h1 className="mt-4 text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(6.6vh,4.4rem)]">
            <PalavrasSobem aoCarregar atraso={0.05}>
              Relógio de ponto facial, sistema e suporte{' '}
              {/* cor sólida: degradê com bg-clip não pega nas palavras animadas uma a uma */}
              <span className="text-purple-300">numa mensalidade só.</span>
            </PalavrasSobem>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg xl:max-w-2xl xl:text-xl">
            O relógio chega pronto para ligar e a equipe da 4Core guia a implantação pelo WhatsApp. Depois,
            suporte e manutenção incluídos, dentro da Portaria 671.
          </p>

          <div className="mt-6 flex flex-col gap-4">
            <BotaoOrcamento origem="primeira_tela" className="w-full sm:w-auto sm:self-start" />
            <QuemResponde />
          </div>

          {/* atalhos: quem já sabe o que quer vai direto, sem rolar a página */}
          <nav aria-label="Ir direto para" className="mt-8 lg:mt-[3vh]">
            <p className="text-xs font-medium text-white/50">Ou vá direto para</p>
            <ul className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
              {solucoes.map((s) => (
                <li key={s.href} className="shrink-0">
                  <Link
                    href={s.href}
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm font-medium text-white/85 backdrop-blur transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
                  >
                    {s.nome}
                    <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <IlhaFechamento />
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- o que vem na mensalidade
// Itens da proposta comercial (Desktop/4Core/contratos). Sem preço até as sócias liberarem.

const itensPlano = [
  { icone: ScanFace, titulo: 'Relógio de ponto facial', texto: 'REP-P da Portaria 671, com tela touch, Wi-Fi e leitor de cartão.' },
  { icone: Cloud, titulo: 'Sistema de ponto em nuvem', texto: 'TopPonto: horas, extras, banco de horas, espelho de ponto, AFD e AEJ.' },
  { icone: Smartphone, titulo: 'Aplicativo no celular', texto: 'Para Android e iPhone, para quem trabalha fora e para consultar o ponto.' },
  { icone: Wrench, titulo: 'Implantação guiada', texto: 'Cadastro da equipe, horários e banco de horas com a nossa orientação no WhatsApp.' },
  { icone: MessageCircle, titulo: 'Suporte com gente', texto: 'Pelo WhatsApp, em horário comercial, sem robô no caminho.' },
  { icone: ShieldCheck, titulo: 'Manutenção e troca', texto: 'Se o relógio der defeito, o conserto ou a troca é com a 4Core.' },
]

function NoPlano() {
  return (
    <section id="plano" className="bg-surface-gray py-14 md:py-20">
      <div className={`${largura} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Na mensalidade</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
            Tudo o que vem no plano, sem conta surpresa.
          </h2>
          <p className="mt-4 max-w-md text-base text-text-secondary md:text-lg">
            O valor depende de quantas pessoas batem ponto. Mande o número no WhatsApp e o comercial responde com o preço.
          </p>
          <BotaoOrcamento origem="plano" className="mt-6 w-full sm:w-auto" fundo="claro" />
        </Reveal>
        <ul className="grid grid-cols-2 gap-3">
          {itensPlano.map((item, i) => {
            const Icone = item.icone
            return (
              <li key={item.titulo}>
                <Reveal atraso={i * 0.05} className="flex h-full flex-col gap-3 rounded-[24px] bg-white p-4 ring-1 ring-brand-light sm:flex-row sm:gap-4 sm:p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-light/70 text-brand-vibrant">
                    <Icone className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm leading-snug font-bold text-brand-deep sm:text-base">{item.titulo}</span>
                    {/* no celular só o título, para a seção não virar uma tela inteira de rolagem */}
                    <span className="mt-1 hidden text-sm leading-relaxed text-text-secondary sm:block">{item.texto}</span>
                  </span>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 4. como funciona

const passos = [
  {
    icone: MessageCircle,
    titulo: 'Conversa pelo WhatsApp',
    texto: 'Você conta quantas pessoas batem ponto e como a equipe trabalha. O comercial indica o equipamento certo, sem empurrar o mais caro.',
  },
  {
    icone: Package,
    titulo: 'O relógio chega pronto para ligar',
    texto: 'Você recebe o relógio facial e o acesso ao sistema de ponto. Fixa na parede, liga no wifi e pronto.',
  },
  {
    icone: Wrench,
    titulo: 'Implantação guiada',
    texto: 'A equipe de implantação orienta pelo WhatsApp o cadastro da equipe, dos horários e do banco de horas, no seu ritmo.',
  },
  {
    icone: ShieldCheck,
    titulo: 'Suporte quando precisar',
    texto: 'Dúvida no sistema, problema no relógio ou troca do equipamento: você fala com gente no WhatsApp, em horário comercial.',
  },
]

export function ComoFunciona({ fundo = 'cinza' }: { fundo?: 'cinza' | 'branco' }) {
  const lista = useRef<HTMLOListElement>(null)
  return (
    <section id="como-funciona" className={`${fundo === 'cinza' ? 'bg-surface-gray' : 'bg-white'} py-14 md:py-20`}>
      <div className={`${largura} grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Como funciona</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
            Do primeiro contato ao ponto rodando.
          </h2>
          <p className="mt-4 text-base text-text-secondary md:text-lg">
            Um fornecedor só para o equipamento, o sistema e o suporte. Quando algo dá errado, você sabe para quem chamar.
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
    texto: 'Facial, digital, cartão ou QR Code. REP-P da Portaria 671.',
    imagem: '/images/products/facial-reader.png',
    href: '/solucoes/relogio-de-ponto',
  },
  {
    nome: 'Ponto no celular e na web',
    texto: 'Para quem trabalha fora: ponto pelo aplicativo no celular.',
    imagem: '/images/products/app-mobile.png',
    cheia: true,
    // no mosaico da tela grande todos os cartões usam recorte de produto, no mesmo fundo
    recorte: '/images/products/software-web.png',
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
    <section id="solucoes" className="bg-white py-14 md:py-20">
      <div className={largura}>
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">O que a gente fornece</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
              Escolha pelo jeito que a sua equipe trabalha.
            </h2>
          </div>
          <Link
            href="/solucoes"
            className="group hidden shrink-0 items-center gap-2 rounded-full border border-brand-deep/15 py-2 pr-2 pl-5 text-sm font-semibold text-brand-deep transition-colors hover:border-brand-deep/40 md:inline-flex"
          >
            Ver todas
            <span className="grid size-8 place-items-center rounded-full bg-brand-deep text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
        </Reveal>
      </div>

      {/* carrossel de arrastar: no celular cada cartão ocupa quase a tela e encaixa ao soltar */}
      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:hidden [&::-webkit-scrollbar]:hidden">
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
                  sizes="(min-width: 1280px) 330px, (min-width: 1024px) 30vw, 78vw"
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

      {/* tela grande: mosaico com o relógio de ponto em destaque e os outros quatro ao lado */}
      <div className={`${largura} mt-10 hidden h-[clamp(560px,46vw,720px)] grid-cols-4 grid-rows-2 gap-4 lg:grid`}>
        {solucoes.map((s, i) => {
          const imagem = 'recorte' in s && s.recorte ? s.recorte : s.imagem
          if (i === 0) {
            return (
              <Link
                key={s.nome}
                href={s.href}
                className="group relative col-span-2 row-span-2 overflow-hidden rounded-[32px] bg-[radial-gradient(120%_90%_at_80%_100%,#5b21b6_0%,#1a0640_55%,#0f0022_100%)] p-10 text-white"
              >
                <span className="pointer-events-none absolute -right-24 -bottom-24 size-[28rem] rounded-full bg-brand-vibrant/30 blur-3xl" />
                <div className="relative z-10 max-w-[46%]">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Controle de jornada</p>
                  <h3 className="mt-3 text-4xl font-bold tracking-[-0.03em] xl:text-5xl">{s.nome}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/70">{s.texto}</p>
                </div>
                <span className="absolute bottom-10 left-10 z-10 inline-flex items-center gap-3 font-semibold">
                  Ver modelos
                  <span className="grid size-11 place-items-center rounded-full bg-white text-brand-deep transition-transform duration-300 group-hover:-rotate-45">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </span>
                <div className="absolute top-[8%] right-[4%] bottom-[6%] w-[48%]">
                  <Image
                    src={imagem}
                    alt={s.nome}
                    fill
                    sizes="40vw"
                    className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)] transition-transform duration-700 group-hover:scale-[1.04] group-hover:-rotate-2"
                  />
                </div>
              </Link>
            )
          }
          return (
            <Link
              key={s.nome}
              href={s.href}
              className="group relative overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#f3ecff_0%,#f7f7fa_60%)] p-6 ring-1 ring-black/[0.04] transition-colors duration-300 hover:bg-[linear-gradient(160deg,#ebdfff_0%,#f3f0fa_60%)]"
            >
              <div className="absolute top-5 right-5 h-[52%] w-[58%]">
                <Image
                  src={imagem}
                  alt={s.nome}
                  fill
                  sizes="18vw"
                  className="object-contain object-right-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-brand-deep xl:text-2xl">{s.nome}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">{s.texto}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-deep text-white transition-all duration-300 group-hover:-rotate-45 group-hover:bg-brand-vibrant">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- 6. antes e depois

const comparacao = [
  { tema: 'Equipamento', sem: 'Compra o relógio e paga o conserto à parte', com: 'Relógio incluso, com manutenção e troca' },
  { tema: 'Configuração', sem: 'Você sozinho, com o manual na mão', com: 'Implantação guiada pelo WhatsApp' },
  { tema: 'Fechamento do ponto', sem: 'Horas somadas linha por linha na planilha', com: 'Espelho de ponto calculado pelo sistema' },
  { tema: 'Arquivos da Portaria 671', sem: 'Ninguém sabe onde estão', com: 'AFD e AEJ gerados pelo sistema' },
  { tema: 'Quando dá problema', sem: 'Fila de atendimento por e-mail', com: 'WhatsApp com o suporte da 4Core' },
]

function AntesDepois() {
  const [com4core, setCom4core] = useState(true)
  const reduzir = useReducedMotion()
  return (
    <section className="nebula-stage py-16 text-white md:py-24">
      <div className={`${largura} grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Compare</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-5xl xl:text-6xl">Como fica o seu mês.</h2>
          <p className="mt-4 hidden max-w-md text-lg text-white/65 lg:block">Troque a chave e veja o que muda em cada parte do mês.</p>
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
        </div>

        <ul className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.04] lg:mt-0">
          {comparacao.map((linha, i) => (
            <li key={linha.tema} className="px-5 py-4 lg:grid lg:grid-cols-[13rem_1fr] lg:items-center lg:gap-6 lg:px-8 lg:py-6">
              <p className="text-xs font-medium text-white/50 lg:text-sm">{linha.tema}</p>
              <div className="relative mt-1 min-h-6 overflow-hidden lg:mt-0">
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
                    className={`text-base font-semibold lg:text-xl ${com4core ? 'text-white' : 'text-white/60 line-through decoration-white/30'}`}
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

// ---------------------------------------------------------------- 8. dúvidas


function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0)
  const reduzir = useReducedMotion()
  return (
    <section id="duvidas" className="bg-surface-gray py-14 md:py-20">
      <div className={`${largura} grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Dúvidas</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl xl:text-6xl">
            Perguntas de quem está escolhendo.
          </h2>
          <div className="mt-8 hidden flex-col gap-4 lg:flex">
            <p className="max-w-sm text-base text-text-secondary">Não achou a sua? Pergunte direto para o comercial.</p>
            <BotaoOrcamento origem="duvidas" className="self-start" />
            <Link href="/guia" className="mt-2 inline-flex items-center gap-1 self-start text-sm font-semibold text-brand-vibrant hover:underline">
              Ou leia os guias: ponto obrigatório, REP-P e ponto no celular <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <div className="rounded-[32px] bg-white p-2 ring-1 ring-black/[0.05]">
          {duvidas.map((d, i) => {
            const estaAberta = aberta === i
            return (
              <div
                key={d.p}
                className={`rounded-[24px] transition-colors duration-300 ${estaAberta ? 'bg-brand-light/60' : 'hover:bg-surface-gray/70'}`}
              >
                <button
                  onClick={() => setAberta(estaAberta ? null : i)}
                  aria-expanded={estaAberta}
                  className="flex min-h-16 w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
                >
                  <span className="w-6 shrink-0 font-mono text-sm font-semibold text-brand-vibrant/70">0{i + 1}</span>
                  <span className="flex-1 text-base font-semibold text-brand-deep md:text-lg">{d.p}</span>
                  <motion.span
                    animate={{ rotate: estaAberta ? 45 : 0 }}
                    transition={reduzir ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 26 }}
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                      estaAberta ? 'bg-brand-deep text-white' : 'bg-surface-gray text-brand-deep'
                    }`}
                  >
                    <Plus className="size-4" aria-hidden />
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
                      <p className="pr-6 pb-5 pl-14 text-base leading-relaxed text-text-secondary sm:pl-[3.75rem] md:pr-16">{d.r}</p>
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
      <div className={`${largura} text-center`}>
        <h2 className="mx-auto max-w-5xl text-3xl font-bold tracking-[-0.03em] text-balance md:text-5xl xl:text-6xl">
          <PalavrasSobem>{titulo}</PalavrasSobem>
        </h2>
        <p className="mt-4 text-base text-white/70 md:text-lg">Sede em Curitiba. O relógio é enviado para a sua empresa.</p>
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
      <Solucoes />
      <NoPlano />
      <ComoFunciona />
      <AntesDepois />
      <Duvidas />
      <ChamadaFinal />
    </>
  )
}
