import type { ReactNode } from 'react';

const TONES = {
  lime: { bg: 'linear-gradient(160deg,#eef8c8 0%,#cfe88a 100%)', ink: '#1a3a2a', tile: '#ffffff', accent: '#5ea83a', dot: '#ffffff' },
  peach: { bg: 'linear-gradient(160deg,#fff1d6 0%,#ffcf95 100%)', ink: '#5a2a08', tile: '#ffffff', accent: '#e2622d', dot: '#ffffff' },
  sky: { bg: 'linear-gradient(160deg,#e6f4ff 0%,#a9d8f7 100%)', ink: '#0f3a5c', tile: '#ffffff', accent: '#2f86c8', dot: '#ffffff' },
  rose: { bg: 'linear-gradient(160deg,#ffe8e0 0%,#ffb8a3 100%)', ink: '#6a1f0e', tile: '#ffffff', accent: '#e2492f', dot: '#ffffff' },
  forest: { bg: 'linear-gradient(160deg,#2d6a47 0%,#1a3a2a 100%)', ink: '#ffffff', tile: '#cfe88a', accent: '#cfe88a', dot: '#ffffff' },
  orange: { bg: 'linear-gradient(160deg,#f58a52 0%,#e2622d 100%)', ink: '#ffffff', tile: '#fff3d6', accent: '#fff3d6', dot: '#ffffff' },
} as const;
export type Tone = keyof typeof TONES;

/** A richer feature card: icon sticker, big outlined number, decorative shapes, hover lift. */
export function FeatureCard({ n, title, text, tone = 'lime', big }: { n?: number | string; /** kept for call sites; icons are no longer shown */ icon?: ReactNode; title: string; text: string; tone?: Tone; big?: boolean }) {
  const t = TONES[tone];
  return (
    <div className="zap-card-pop group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 sm:p-7" style={{ background: t.bg, color: t.ink, boxShadow: '0 10px 0 rgba(26,58,42,0.14), 0 22px 36px rgba(26,58,42,0.1)' }}>
      {/* decorative shapes */}
      <svg className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 opacity-60 transition-transform duration-500 group-hover:rotate-12" viewBox="0 0 120 120" aria-hidden>
        <circle cx="60" cy="60" r="56" fill={t.dot} opacity="0.35" /><circle cx="60" cy="60" r="38" fill={t.dot} opacity="0.35" />
      </svg>
      <svg className="pointer-events-none absolute bottom-0 left-0 h-12 w-full opacity-40" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden>
        <path d="M0,28 C60,6 120,50 200,28 S340,8 400,30 L400,48 L0,48 Z" fill={t.dot} />
      </svg>
      <svg className="pointer-events-none absolute left-[48%] top-5 h-3 w-3" viewBox="0 0 24 24" aria-hidden><path d="M12 1 L14 10 L23 12 L14 14 L12 23 L10 14 L1 12 L10 10 Z" fill={t.dot} /></svg>

      <div className="relative flex items-start justify-start">
        {n !== undefined ? (
          <span className="zap-h select-none text-[4.2rem] leading-none" style={{ color: 'transparent', WebkitTextStroke: `3px ${t.accent}`, opacity: 0.85 }}>{typeof n === 'number' ? String(n).padStart(2, '0') : n}</span>
        ) : null}
      </div>

      <h3 className={`zap-h relative ${n !== undefined ? 'mt-3' : 'mt-14'} ${big ? 'text-5xl' : 'text-[2rem]'}`} style={{ color: t.ink, lineHeight: 1.05 }}>{title}</h3>
      <p className="relative mt-2 text-[0.95rem] font-bold leading-relaxed opacity-90">{text}</p>
      <span className="relative mt-auto inline-flex pt-5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1" style={{ background: t.tile, color: tone === 'forest' ? '#1a3a2a' : tone === 'orange' ? '#e2622d' : t.accent }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </span>
    </div>
  );
}
