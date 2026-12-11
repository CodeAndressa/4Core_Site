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
    default: '4Core - Especialista em controle de ponto e acesso',
    template: '%s - 4Core',
  },
  description:
    'Relógio de ponto + software: a solução completa para controle de jornada e acesso. Consultoria especializada para RH e departamento pessoal.',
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
    title: '4Core - Especialista em controle de ponto e acesso',
    description:
      'Relógio de ponto + software: a solução completa para controle de jornada e acesso. Consultoria especializada para RH e DP.',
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
