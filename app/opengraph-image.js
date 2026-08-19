import { ImageResponse } from 'next/og';

export const alt = 'DealAdler.de – handverlesene Amazon-Funde';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 44, fontWeight: 700 }}>
          <span>🦅</span>
          <span>DealAdler</span>
        </div>
        <div style={{ height: 6, width: 120, background: '#facc15', margin: '32px 0' }} />
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-2px' }}>
          Handverlesene Funde
        </div>
        <div style={{ fontSize: 34, color: '#94a3b8', marginTop: 24 }}>
          Kuratiert statt durchgeschleust · dealadler.de
        </div>
      </div>
    ),
    size
  );
}
