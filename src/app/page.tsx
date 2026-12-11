import { HomeNova } from '@/components/home/HomeNova'
import { BarraWhatsApp } from '@/components/home/BarraWhatsApp'

/**
 * Página inicial da 4Core, pensada primeiro para o celular.
 * A versão anterior (diagnóstico, calculadora, checklist e seis chamadas diferentes)
 * está no histórico do git; calculadora e checklist vão virar páginas próprias.
 */
export default function HomePage() {
  return (
    <>
      <HomeNova />
      <BarraWhatsApp />
    </>
  )
}
