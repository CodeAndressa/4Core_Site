import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { AppShell } from '@/components/layout/AppShell'
import { PageViewTracker } from '@/components/tracking/PageViewTracker'
import { WhatsAppClickTracker } from '@/components/tracking/WhatsAppClickTracker'
import { MarketingPixels } from '@/components/tracking/MarketingPixels'
import { SITE_URL } from '@/lib/constants'
import { company } from '@/data/company'
import { commercialContacts } from '@/data/contacts'
import { solutions } from '@/data/solutions'
import { CONTACTS } from '@/lib/constants/contacts'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    // './' vira o caminho de cada página (ex.: https://www.4core.site/solucoes/catracas)
    canonical: './',
  },
  title: {
    default: 'Relógio de ponto e controle de acesso em Curitiba | 4Core',
    template: '%s - 4Core',
  },
  description:
    'Relógio de ponto, ponto no celular, catracas e controle de acesso em Curitiba e região. Relógio facial, sistema de ponto e suporte numa mensalidade, com implantação guiada pelo WhatsApp. Orçamento pelo WhatsApp.',
  keywords: [
    'controle de ponto',
    'relógio de ponto',
    'software de ponto',
    'controle de acesso',
    'conformidade trabalhista',
    'portaria 671',
    'gestão de jornada',
    'consultoria trabalhista',
    'registro eletrônico de ponto',
    'REP',
    '4Core',
  ],
  authors: [{ name: '4Core Consultoria' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: '4Core',
    url: './',
    title: 'Relógio de ponto e controle de acesso em Curitiba | 4Core',
    description:
      'Relógio de ponto facial, sistema e suporte numa mensalidade, com implantação guiada pelo WhatsApp. Também catracas e controle de acesso. Orçamento pelo WhatsApp.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

// Dados de empresa local para o Google (aparece em busca e no mapa)
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#empresa`,
  name: '4Core Consultoria',
  description: company.description,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-purple.png`,
  image: `${SITE_URL}/opengraph-image`,
  email: company.email,
  telephone: `+${commercialContacts.primary}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    addressCountry: 'BR',
  },
  areaServed: [
    { '@type': 'City', name: 'Curitiba' },
    { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Curitiba' },
  ],
  sameAs: [company.social.instagram, company.social.linkedin],
  contactPoint: [
    ...CONTACTS.comercial.map((c) => ({
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: c.tel.replace('tel:', ''),
      areaServed: 'BR-PR',
      availableLanguage: 'Portuguese',
    })),
    {
      '@type': 'ContactPoint',
      contactType: 'technical support',
      telephone: CONTACTS.suporte.tel.replace('tel:', ''),
      areaServed: 'BR-PR',
      availableLanguage: 'Portuguese',
    },
  ],
  knowsAbout: [
    'Relógio de ponto eletrônico',
    'Portaria 671',
    'REP-P',
    'REP-C',
    'Ponto eletrônico web e celular',
    'Catracas eletrônicas',
    'Controle de acesso',
    'Bastão de ronda',
    'Integração do ponto com a folha de pagamento',
  ],
  // cada solução como serviço oferecido, com a página dela
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Soluções 4Core',
    itemListElement: solutions.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.name,
        description: s.tagline,
        url: `${SITE_URL}/solucoes/${s.slug}`,
        areaServed: { '@type': 'City', name: 'Curitiba' },
        provider: { '@id': `${SITE_URL}/#empresa` },
      },
    })),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17861688846"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17861688846');
          `}
        </Script>
        <Script id="google-ads-conversion" strategy="afterInteractive">
          {`
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                'send_to': 'AW-17861688846/8nAMCP7ww-EbEI78jsVC',
                'value': 1.0,
                'currency': 'BRL',
                'event_callback': callback
              });
              return false;
            }
          `}
        </Script>
        <MarketingPixels />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <PageViewTracker />
        <WhatsAppClickTracker />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
