import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Imagem que aparece quando o link do site é compartilhado (WhatsApp, LinkedIn, Instagram)
export const alt = '4Core: relógio de ponto e controle de acesso em Curitiba'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/images/logo-white.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #16022f 0%, #0F0022 55%, #3a0a7a 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={150} height={150} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.15, maxWidth: 1040 }}>
            Relógio de ponto instalado, configurado e integrado à sua folha
          </div>
          <div style={{ fontSize: 34, color: '#DFCCFF', marginTop: 28 }}>
            Controle de ponto e acesso em Curitiba e região
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#DFCCFF' }}>www.4core.site</div>
      </div>
    ),
    { ...size }
  )
}
