'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { getWhatsAppUrl } from '@/lib/constants'
import { WhatsAppIcone } from './HomeNova'
import { Mascote } from '@/components/ui/Mascote'

// No celular, depois que a primeira tela sai de vista, o botão de orçamento fica preso no rodapé
// (como o dock da SoaresLab). Some de novo quando a chamada final aparece, para não repetir botão.
export function BarraWhatsApp({
  mensagem = 'Olá! Quero um orçamento de controle de ponto. Na minha empresa são ___ pessoas batendo ponto.',
}: {
  mensagem?: string
} = {}) {
  const [visivel, setVisivel] = useState(false)
  const reduzir = useReducedMotion()

  useEffect(() => {
    const inicio = document.getElementById('inicio')
    const final = document.getElementById('chamada-final')
    let inicioVisivel = true
    let finalVisivel = false
    const atualizar = () => setVisivel(!inicioVisivel && !finalVisivel)
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.target === inicio) inicioVisivel = e.isIntersecting
        if (e.target === final) finalVisivel = e.isIntersecting
      }
      atualizar()
    }, { threshold: 0.05 })
    if (inicio) obs.observe(inicio)
    if (final) obs.observe(final)
    return () => obs.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          initial={reduzir ? false : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduzir ? undefined : { y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('abrir-chat-4core'))}
            aria-label="Tirar dúvida com o assistente da 4Core"
            className="holo-borda grid size-16 shrink-0 place-items-center rounded-2xl p-[1.5px] shadow-[0_18px_50px_-10px_rgba(15,0,34,0.6)]"
          >
            <span className="grid size-full place-items-center rounded-[14.5px] bg-brand-deep">
              <Mascote tamanho={40} />
            </span>
          </button>
          <a
            href={getWhatsAppUrl(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-source="barra_fixa_celular"
            className="flex min-h-16 min-w-0 flex-1 items-center gap-3 rounded-2xl bg-brand-deep/95 py-2 pr-2 pl-2.5 text-white shadow-[0_18px_50px_-10px_rgba(15,0,34,0.6)] ring-1 ring-white/10 backdrop-blur-md"
          >
            <span className="flex shrink-0 -space-x-2">
              {['larissa', 'danielle'].map((n) => (
                <Image key={n} src={`/images/equipe/${n}-avatar.webp`} alt="" width={36} height={36} className="size-9 rounded-full object-cover ring-2 ring-brand-deep" />
              ))}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-sm font-semibold">Pedir orçamento</span>
              <span className="block truncate text-xs text-white/60">Resposta da Larissa ou da Danielle</span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-vibrant">
              <WhatsAppIcone className="size-6" />
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
