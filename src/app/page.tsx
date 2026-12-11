import { HomeNova } from '@/components/home/HomeNova'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'
import { duvidas } from '@/data/duvidas'

// perguntas frequentes para o Google e as IAs: as mesmas que a home mostra
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: duvidas.map((d) => ({
    '@type': 'Question',
    name: d.p,
    acceptedAnswer: { '@type': 'Answer', text: d.r },
  })),
}

/**
 * Página inicial da 4Core, pensada primeiro para o celular.
 * A versão anterior (diagnóstico, calculadora, checklist e seis chamadas diferentes)
 * está no histórico do git; calculadora e checklist vão virar páginas próprias.
 */
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <HomeNova />
      <BarraWhatsApp />
    </>
  )
}
