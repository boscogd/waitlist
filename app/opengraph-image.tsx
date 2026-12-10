import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// La imagen que se ve al compartir la web (WhatsApp, Instagram, X…).
// Se genera al compilar con la marca real: logotipo, Lora/Inter y una
// captura de la app. Los archivos están en app/_og.
export const alt = 'Refugio en la Palabra, app católica de oración';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const AZUL = '#1F3A5F';
const AZUL_800 = '#16263F';
const DORADO = '#B8923A';
const MARFIL = '#FAF7F0';

const archivo = (nombre: string) => readFile(join(process.cwd(), 'app', '_og', nombre));
const dataUri = (buf: Buffer, tipo: string) => `data:${tipo};base64,${buf.toString('base64')}`;

export default async function Image() {
  const [lora, inter, interSemi, marca, pantalla] = await Promise.all([
    archivo('lora-latin-700-normal.woff'),
    archivo('inter-latin-500-normal.woff'),
    archivo('inter-latin-600-normal.woff'),
    archivo('marca.png'),
    archivo('pantalla.jpg'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: MARFIL,
          fontFamily: 'Inter',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Fondo azul tras el móvil */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 430,
            height: 630,
            background: AZUL,
            display: 'flex',
          }}
        />

        {/* Texto */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 700,
            height: '100%',
            padding: '64px 0 60px 72px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 124,
              height: 124,
              borderRadius: 30,
              background: '#FFFFFF',
              boxShadow: '0 10px 30px rgba(31, 58, 95, 0.14)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dataUri(marca, 'image/png')} width={86} height={92} alt="" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                display: 'flex',
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: 3,
                color: DORADO,
                marginBottom: 18,
              }}
            >
              APP CATÓLICA DE ORACIÓN
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontFamily: 'Lora',
                fontWeight: 700,
                fontSize: 92,
                lineHeight: 1.04,
                letterSpacing: -1.5,
                color: AZUL,
              }}
            >
              <span>Refugio en</span>
              <span>la Palabra</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 24,
              fontWeight: 500,
              color: '#4B5563',
            }}
          >
            Rosario guiado · Evangelio del día · Compañero de fe
          </div>
        </div>

        {/* Móvil con la app */}
        <div
          style={{
            position: 'absolute',
            top: 64,
            right: 96,
            width: 352,
            height: 700,
            display: 'flex',
            padding: 11,
            borderRadius: 52,
            background: AZUL_800,
            boxShadow: '0 30px 60px rgba(10, 20, 40, 0.45)',
          }}
        >
          <div style={{ display: 'flex', width: 330, height: 680, borderRadius: 42, overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dataUri(pantalla, 'image/jpeg')} width={330} height={629} alt="" />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Lora', data: lora, weight: 700, style: 'normal' },
        { name: 'Inter', data: inter, weight: 500, style: 'normal' },
        { name: 'Inter', data: interSemi, weight: 600, style: 'normal' },
      ],
    }
  );
}
