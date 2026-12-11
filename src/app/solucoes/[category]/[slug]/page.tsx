import { permanentRedirect } from 'next/navigation'

// Endereços antigos de produto (/solucoes/controle-de-jornada/relogio-de-ponto e afins).
// A página antiga prometia "100%" e "80% menos tempo" sem fonte; quem chega por link velho
// ou pelo Google vai para a página nova da solução.
const destino: Record<string, string> = {
  'relogio-de-ponto': '/solucoes/relogio-de-ponto',
  'ponto-web': '/solucoes/ponto-web',
  'sistema-de-ponto': '/solucoes/ponto-web',
  catracas: '/solucoes/catracas',
  'controle-de-acesso': '/solucoes/controle-de-acesso',
  'bastao-de-ronda': '/solucoes/bastao-de-ronda',
}

export default async function Pagina({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { slug } = await params
  permanentRedirect(destino[slug] ?? '/solucoes')
}
