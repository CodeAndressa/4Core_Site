'use client'

import { Headphones, MessageCircle, Settings2 } from 'lucide-react'
import { PalavrasSobem, Reveal } from '@/components/home/movimento'
import { BotaoOrcamento, ChamadaFinal, ComoFunciona, QuemResponde, largura } from '@/components/home/HomeNova'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'

// Página Sobre: fala da empresa e de como ela atende, por área.
// Sem contar pessoas: a Andressa pediu em 11/12/2026 para não destacar o tamanho da equipe.
// Sem número nem história inventada.

const areas = [
  {
    icone: MessageCircle,
    area: 'Comercial',
    texto: 'Entende como a sua empresa trabalha, indica o equipamento e monta a proposta.',
  },
  {
    icone: Settings2,
    area: 'Implantação e sistema',
    texto: 'Guia pelo WhatsApp o cadastro da equipe, das regras de jornada e do banco de horas, até o ponto rodar.',
  },
  {
    icone: Headphones,
    area: 'Suporte',
    texto: 'Atende quando você chama: dúvida no sistema, problema no relógio ou troca do equipamento.',
  },
]

const principios = [
  {
    titulo: 'Implantação sem pressa',
    texto: 'A orientação vai passo a passo, no seu ritmo, para jornada, banco de horas e horários ficarem certos desde o primeiro mês.',
  },
  {
    titulo: 'Ouvir antes de indicar',
    texto: 'A gente entende como a sua empresa trabalha antes de sugerir equipamento ou sistema.',
  },
  {
    titulo: 'Dentro da Portaria 671',
    texto: 'Relógios certificados e os arquivos que a fiscalização pede, gerados do jeito certo.',
  },
]

export function PaginaSobre() {
  return (
    <>
      <section id="inicio" className="nebula-stage text-white">
        <div className={`${largura} pt-28 pb-14 lg:pt-36 lg:pb-16`}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Sobre a 4Core</p>
          <h1 className="mt-4 max-w-5xl text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(6.6vh,4.4rem)]">
            <PalavrasSobem aoCarregar atraso={0.05}>
              Controle de ponto e acesso em Curitiba, <span className="text-purple-300">com sistema e suporte.</span>
            </PalavrasSobem>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            A 4Core fornece relógio de ponto, catraca e controle de acesso com o sistema, guia a implantação pelo
            WhatsApp e dá suporte depois. Um fornecedor só, do começo ao fim.
          </p>
          <div className="mt-7 flex flex-col gap-4">
            <BotaoOrcamento origem="sobre_topo" className="w-full sm:w-auto sm:self-start" />
            <QuemResponde />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className={largura}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Como você é atendido</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
            Cada etapa tem uma área cuidando dela.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {areas.map((a, i) => {
              const Icone = a.icone
              return (
                <li key={a.area}>
                  <Reveal atraso={i * 0.08} className="h-full rounded-[28px] bg-surface-gray p-6 lg:p-8">
                    <span className="grid size-11 place-items-center rounded-2xl bg-brand-deep text-white">
                      <Icone className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-brand-deep lg:text-2xl">{a.area}</h3>
                    <p className="mt-2 text-base leading-relaxed text-text-secondary">{a.texto}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <ComoFunciona />

      <section className="bg-white py-14 md:py-20">
        <div className={largura}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">O que guia o trabalho</p>
          <h2 className="mt-3 max-w-4xl text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
            O relógio é só o jeito de registrar. O que importa é o ponto certo.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {principios.map((p, i) => (
              <li key={p.titulo}>
                <Reveal atraso={i * 0.08} className="h-full rounded-[28px] border border-black/[0.06] p-6 lg:p-8">
                  <span className="font-mono text-sm font-semibold text-brand-vibrant">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold text-brand-deep">{p.titulo}</h3>
                  <p className="mt-2 text-base leading-relaxed text-text-secondary">{p.texto}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ChamadaFinal />
      <BarraWhatsApp />
    </>
  )
}
