'use client'

import Image from 'next/image'
import { Mail } from 'lucide-react'
import { PalavrasSobem, Reveal } from '@/components/home/movimento'
import { BotaoOrcamento, WhatsAppIcone, largura } from '@/components/home/HomeNova'
import { Mascote } from '@/components/ui/Mascote'
import { ContactForm } from '@/components/forms/ContactForm'
import { CONTACTS } from '@/lib/constants/contacts'
import { company } from '@/data/company'

// Contato: três caminhos diretos no topo (orçamento, suporte, dúvida rápida no chat),
// cada um com quem responde, e o formulário para quem prefere deixar os dados.
// Sem prazo de resposta prometido: isso é com as sócias.

function Avatares({ nomes }: { nomes: string[] }) {
  return (
    <span className="flex -space-x-2.5">
      {nomes.map((n) => (
        <Image key={n} src={`/images/equipe/${n}-avatar.webp`} alt="" width={40} height={40} className="size-10 rounded-full object-cover ring-2 ring-[#1a0640]" />
      ))}
    </span>
  )
}

export function PaginaContato() {
  return (
    <>
      <section id="inicio" className="nebula-stage text-white">
        <div className={`${largura} pt-28 pb-16 lg:pt-36 lg:pb-16`}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-lilac uppercase">Contato</p>
          <h1 className="mt-4 max-w-3xl text-[2.15rem] leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[min(6.6vh,4.4rem)]">
            <PalavrasSobem aoCarregar atraso={0.05}>
              Fale direto com <span className="text-purple-300">quem resolve.</span>
            </PalavrasSobem>
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">Escolha o assunto e fale direto com a área certa.</p>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <Reveal className="flex flex-col rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <Avatares nomes={['larissa', 'danielle']} />
                <span className="leading-tight">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-brand-lilac uppercase">Orçamento</span>
                  <span className="block text-sm text-white/70">Larissa ou Danielle, do comercial</span>
                </span>
              </div>
              <p className="mt-4 mb-5 text-base text-white/85">Mande quantas pessoas batem ponto e o que você precisa.</p>
              <BotaoOrcamento origem="contato_orcamento" className="mt-auto w-full" />
            </Reveal>

            <Reveal atraso={0.08} className="flex flex-col rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <Avatares nomes={['thay']} />
                <span className="leading-tight">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-brand-lilac uppercase">Suporte</span>
                  <span className="block text-sm text-white/70">Thayane, para quem já é cliente</span>
                </span>
              </div>
              <p className="mt-4 mb-5 text-base text-white/85">Relógio parado, dúvida no sistema ou no fechamento do mês.</p>
              <a
                href={CONTACTS.suporte.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp-source="contato_suporte"
                className="mt-auto flex min-h-14 items-center justify-between rounded-full border border-white/15 bg-white/[0.06] py-2 pr-2 pl-6 font-semibold text-white transition hover:bg-white/10"
              >
                Abrir chamado no WhatsApp
                <span className="grid size-10 place-items-center rounded-full bg-white text-brand-vibrant">
                  <WhatsAppIcone className="size-5" />
                </span>
              </a>
            </Reveal>

            <Reveal atraso={0.16} className="flex flex-col rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-brand-deep ring-1 ring-white/10">
                  <Mascote tamanho={32} />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-brand-lilac uppercase">Dúvida rápida</span>
                  <span className="block text-sm text-white/70">Assistente da 4Core, na hora</span>
                </span>
              </div>
              <p className="mt-4 mb-5 text-base text-white/85">Qual relógio serve, o que é a Portaria 671, como funciona a implantação.</p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('abrir-chat-4core'))}
                className="holo-borda mt-auto rounded-full p-[1.5px]"
              >
                <span className="flex min-h-14 items-center justify-center rounded-full bg-[#14052e] px-6 font-semibold text-white">
                  Perguntar ao assistente
                </span>
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface-gray py-16 md:py-24">
        <div className={`${largura} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-vibrant uppercase">Prefere formulário?</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-brand-deep md:text-4xl">Deixe seus dados que o comercial chama você.</h2>
            <p className="mt-4 text-base text-text-secondary">
              Ou escreva para{' '}
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-1 font-semibold text-brand-vibrant underline-offset-4 hover:underline">
                <Mail className="size-4" aria-hidden />
                {company.email}
              </a>
              .
            </p>
          </Reveal>
          <Reveal atraso={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
