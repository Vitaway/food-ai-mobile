import type { CSSProperties, ReactNode } from 'react';

/**
 * MiraFood icon family: chunky ink outline (#1a3a2a), rounded joins, one soft colour fill and an orange accent.
 * Same language as the illustrations. Brand marks (Google, Apple, stores) are the only icons not drawn here.
 */
const INK = '#1a3a2a';
const ACCENT = '#e2622d';

export const ICON_FILLS = { lime: '#cfe88a', peach: '#ffcf95', sky: '#a9d8f7', rose: '#ffb8a3', white: '#ffffff', mint: '#e2f0b6', sun: '#ffd45a' } as const;
export type IconFill = keyof typeof ICON_FILLS;

const o = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

type Draw = (f: string) => ReactNode;
const DRAW: Record<string, Draw> = {
  camera: (f) => (<><path d="M7 17h8l3-5h12l3 5h8a2 2 0 012 2v18a3 3 0 01-3 3H8a3 3 0 01-3-3V19a2 2 0 012-2z" fill={f} {...o} /><circle cx="24" cy="27" r="8" fill="#fff" {...o} /><circle cx="24" cy="27" r="3" fill={ACCENT} stroke="none" /><circle cx="38" cy="22" r="1.8" fill={ACCENT} stroke="none" /></>),
  gallery: (f) => (<><rect x="5" y="8" width="38" height="32" rx="5" fill={f} {...o} /><circle cx="17" cy="19" r="4.5" fill={ACCENT} {...o} /><path d="M5 35l11-10 9 8 7-6 11 9" fill="#fff" {...o} /></>),
  describe: (f) => (<><path d="M10 6h20l10 10v24a3 3 0 01-3 3H10a3 3 0 01-3-3V9a3 3 0 013-3z" fill={f} {...o} /><path d="M30 6v10h10" fill="#fff" {...o} /><path d="M14 24h20M14 31h20M14 38h9" {...o} /><circle cx="36" cy="38" r="3" fill={ACCENT} stroke="none" /></>),
  spark: (f) => (<><path d="M22 5l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill={f} {...o} /><path d="M38 5v8M34 9h8" stroke={ACCENT} strokeWidth="3.4" strokeLinecap="round" /><circle cx="40" cy="38" r="2.6" fill={ACCENT} stroke="none" /></>),
  verified: (f) => (<><path d="M24 4l16 6v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" fill={f} {...o} /><path d="M16 24l6 6 11-12" fill="none" stroke={ACCENT} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" /></>),
  chart: (f) => (<><rect x="5" y="5" width="38" height="38" rx="6" fill={f} {...o} /><path d="M12 33l9-10 6 6 10-14" fill="none" {...o} /><circle cx="37" cy="15" r="3.4" fill={ACCENT} {...o} /></>),
  water: (f) => (<><path d="M24 4C15 16 10 23 10 30a14 14 0 0028 0c0-7-5-14-14-26z" fill={f} {...o} /><path d="M17 31c0 4 3 7 7 7" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /><circle cx="33" cy="26" r="2" fill={ACCENT} stroke="none" /></>),
  chat: (f) => (<><path d="M8 8h32a3 3 0 013 3v20a3 3 0 01-3 3H23l-10 9v-9H8a3 3 0 01-3-3V11a3 3 0 013-3z" fill={f} {...o} /><circle cx="16" cy="21" r="2.4" fill={INK} stroke="none" /><circle cx="24" cy="21" r="2.4" fill={INK} stroke="none" /><circle cx="32" cy="21" r="2.4" fill={ACCENT} stroke="none" /></>),
  lock: (f) => (<><path d="M15 21v-6a9 9 0 0118 0v6" fill="none" {...o} /><rect x="8" y="21" width="32" height="22" rx="6" fill={f} {...o} /><circle cx="24" cy="31" r="3.4" fill={ACCENT} {...o} /><path d="M24 34v4" {...o} /></>),
  coach: (f) => (<><circle cx="24" cy="26" r="10" fill="#8d5a3b" {...o} /><path d="M13 20c-3-9 4-13 11-12 7-1 14 3 11 12z" fill="#fff" {...o} /><rect x="13" y="19" width="22" height="5" rx="2.5" fill="#fff" {...o} /><path d="M8 44c0-9 7-12 16-12s16 3 16 12z" fill={f} {...o} /></>),
  clipboard: (f) => (<><rect x="9" y="7" width="30" height="36" rx="5" fill={f} {...o} /><rect x="17" y="3" width="14" height="8" rx="3" fill="#fff" {...o} /><path d="M16 24l5 5 10-10" fill="none" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M16 36h16" {...o} /></>),
  leaf: (f) => (<><path d="M8 40C8 20 20 8 42 6c0 22-12 34-30 34" fill={f} {...o} /><path d="M8 40C16 30 24 22 34 16" fill="none" {...o} /></>),
  mail: (f) => (<><rect x="4" y="9" width="40" height="30" rx="6" fill={f} {...o} /><path d="M6 14l18 14 18-14" fill="none" {...o} /><circle cx="38" cy="14" r="3.2" fill={ACCENT} stroke="none" /></>),
  phone: (f) => (<><path d="M13 5h7l3 10-5 3a24 24 0 0012 12l3-5 10 3v7a4 4 0 01-4 4A34 34 0 018 9a4 4 0 015-4z" fill={f} {...o} /><path d="M30 9a10 10 0 019 9" fill="none" stroke={ACCENT} strokeWidth="3.4" strokeLinecap="round" /></>),
  arrow: (f) => (<><circle cx="24" cy="24" r="19" fill={f} {...o} /><path d="M15 24h17M26 17l7 7-7 7" fill="none" {...o} /></>),
  plus: (f) => (<><circle cx="24" cy="24" r="19" fill={f} {...o} /><path d="M24 15v18M15 24h18" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" /></>),
  tick: (f) => (<><circle cx="24" cy="24" r="19" fill={f} {...o} /><path d="M15 25l7 7 12-14" fill="none" stroke={ACCENT} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" /></>),
  menu: () => (<><path d="M8 14h32M8 24h32M8 34h22" fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round" /></>),
  close: () => (<><path d="M12 12l24 24M36 12L12 36" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" /></>),
  login: (f) => (<><path d="M20 8h18a3 3 0 013 3v26a3 3 0 01-3 3H20" fill={f} {...o} /><path d="M6 24h20M19 16l8 8-8 8" fill="none" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></>),
  heart: (f) => (<><path d="M24 41C10 31 6 24 6 17a9 9 0 0118-3 9 9 0 0118 3c0 7-4 14-18 24z" fill={f} {...o} /></>),
  instagram: () => (<><rect x="7" y="7" width="34" height="34" rx="10" fill="none" stroke="currentColor" strokeWidth="3.4" /><circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" strokeWidth="3.4" /><circle cx="34" cy="14" r="2.4" fill="currentColor" /></>),
  x: () => (<><path d="M9 8l30 32M39 8L9 40" fill="none" stroke="currentColor" strokeWidth="4.4" strokeLinecap="round" /></>),
};

export type IconName = keyof typeof DRAW;

export function MIcon({ name, fill = 'lime', className = 'h-6 w-6', style }: { name: IconName; fill?: IconFill; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      {DRAW[name](ICON_FILLS[fill])}
    </svg>
  );
}
