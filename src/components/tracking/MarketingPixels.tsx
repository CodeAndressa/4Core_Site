import Script from 'next/script'

/**
 * GA4 e pixel da Meta, ligados só quando as variáveis existem na Vercel:
 *   NEXT_PUBLIC_GA4_ID        ex.: G-XXXXXXXXXX (Google Analytics > Administrador > Fluxos de dados)
 *   NEXT_PUBLIC_META_PIXEL_ID ex.: 123456789012345 (Gerenciador de Eventos da Meta)
 * Sem as variáveis, nada é carregado. O gtag em si já vem do Google Ads no layout.
 */
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

export function MarketingPixels() {
  return (
    <>
      {GA4_ID && (
        <Script id="ga4-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('config', '${GA4_ID}');
          `}
        </Script>
      )}
      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
            document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  )
}
