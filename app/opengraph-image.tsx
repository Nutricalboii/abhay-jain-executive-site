import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-static';
export const alt = 'Abhay Jain, Senior Director of Power & Analog at Renesas Electronics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const portrait = await readFile(join(process.cwd(), 'public/Abhay_Jain_profile_pic.jpg'));

export default function OpenGraphImage() {
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          position: 'relative',
          width: '100%',
          height: '100%',
          background: '#F4F6F8',
          color: '#172435',
          fontFamily: 'Arial, sans-serif',
          padding: '64px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 690, paddingRight: 28 }}>
          <div style={{ display: 'flex', width: 48, height: 5, background: '#A45F12', marginBottom: 28 }} />
          <div style={{ fontSize: 66, fontWeight: 700, letterSpacing: -2, lineHeight: 1.08, marginBottom: 24 }}>
            Abhay Jain
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.3, marginBottom: 12 }}>
            Senior Director, Power &amp; Analog
          </div>
          <div style={{ fontSize: 22, lineHeight: 1.45, color: '#4B5868' }}>
            Renesas Electronics · India
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            right: 64,
            top: 50,
            width: 360,
            height: 530,
            overflow: 'hidden',
            border: '1px solid #D9E0E6',
            borderRadius: 4,
            background: '#FFFFFF',
          }}
        >
          {/* ImageResponse renders OG assets with Satori, which requires a raw img element. */}
          {/* oxlint-disable-next-line next/no-img-element */}
          <img src={portraitSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    ),
    size,
  );
}
