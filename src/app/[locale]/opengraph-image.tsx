import { ImageResponse } from 'next/og';
import { profile } from '@/content/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name} — Portfolio`;

/** Imagem de compartilhamento gerada em código (troque por public/images/og.jpg se preferir). */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 80,
          background: '#07070a',
          backgroundImage:
            'radial-gradient(circle at 78% 38%, rgba(94,242,255,0.55), transparent 32%), radial-gradient(circle at 86% 62%, rgba(255,79,216,0.5), transparent 36%), radial-gradient(circle at 70% 70%, rgba(139,92,255,0.45), transparent 40%)',
          color: '#f2efe8',
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 6, opacity: 0.6, display: 'flex' }}>
          {locale === 'en' ? 'PORTFOLIO · 2026' : 'PORTFÓLIO · 2026'}
        </div>
        <div style={{ fontSize: 168, fontWeight: 700, lineHeight: 0.86, letterSpacing: -8, marginTop: 24, display: 'flex' }}>
          {profile.firstName.toUpperCase()}
        </div>
        <div style={{ fontSize: 168, fontWeight: 700, lineHeight: 0.86, letterSpacing: -8, display: 'flex' }}>
          {profile.lastName.toUpperCase()}
        </div>
        <div style={{ fontSize: 34, marginTop: 32, opacity: 0.85, display: 'flex' }}>
          {locale === 'en' ? 'Design engineer in training' : 'Design engineer em formação'}
        </div>
      </div>
    ),
    size,
  );
}
