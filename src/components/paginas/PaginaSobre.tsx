'use client'

import { PalavrasSobem, Reveal, TextoQueAcende } from '@/components/home/movimento'
import { BotaoOrcamento, ChamadaFinal, QuemResponde, largura } from '@/components/home/HomeNova'
import { EquipePendurada } from '@/components/home/EquipePendurada'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'

// Página Sobre na linguagem da home. Sem número nem história inventada: só o que a 4Core faz,
// quem são as sócias (informado pela Andressa em 11/12/2026) e os princípios que já estavam no site,
// reescritos sem frase de efeito.

const principios = [
  {
    titulo: 'Cada parâmetro conferido',
    texto: 'Jornada, banco de horas e regras de horário configurados com cuidado, para o espelho de ponto sair certo.',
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
        <div className={`${largura} pt-28 pb-16 lg:pt-40 lg:pb-24`}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Sobre a 4Core</p>
          <h1 className="mt-4 max-w-4xl text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
            <PalavrasSobem aoCarregar atraso={0.05}>
              Quatro sócias de Curitiba cuidando do <span className="text-purple-300">ponto da sua empresa.</span>
            </PalavrasSobem>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            A 4Core instala relógio de ponto, catraca e controle de acesso, configura o sistema e acompanha o fechamento do
            ponto todo mês. Quem atende são as próprias sócias.
          </p>
          <div className="mt-7 flex flex-col gap-4">
            <BotaoOrcamento origem="sobre_topo" className="w-full sm:w-auto sm:self-start" />
            <QuemResponde />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={`${largura} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <EquipePendurada />
          </Reveal>
          <Reveal atraso={0.1}>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Quem faz</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-5xl">
              Cada uma cuida de uma parte.
            </h2>
            <dl className="mt-6 divide-y divide-black/[0.06] rounded-[28px] border border-black/[0.06] bg-surface-gray">
              {[
                ['Comercial', 'Larissa e Danielle', 'Orçamento, proposta e o primeiro contato.'],
                ['Suporte', 'Thayane', 'Chamados e ajuda no dia a dia depois da instalação.'],
                ['TI', 'Andressa', 'Sistema de ponto e integração com a sua folha.'],
              ].map(([area, quem, texto]) => (
                <div key={area} className="flex gap-4 px-5 py-4">
                  <dt className="w-24 shrink-0 pt-0.5 text-xs font-semibold tracking-[0.12em] text-brand-vibrant uppercase">{area}</dt>
                  <dd>
                    <span className="block font-bold text-brand-deep">{quem}</span>
                    <span className="block text-sm text-text-secondary">{texto}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-gray py-16 md:py-24">
        <div className={largura}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">O que guia o trabalho</p>
          <TextoQueAcende
            className="mt-4 max-w-4xl text-[1.65rem] leading-[1.2] font-bold tracking-[-0.03em] text-brand-deep md:text-5xl"
            texto="O relógio é só o jeito de registrar. O que importa é o ponto certo, dentro da lei, fechando a folha sem retrabalho."
            destaque={['ponto', 'certo,']}
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {principios.map((p, i) => (
              <li key={p.titulo}>
                <Reveal atraso={i * 0.08} className="h-full rounded-[28px] bg-white p-6">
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
