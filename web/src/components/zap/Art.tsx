import type { ReactNode } from 'react';

/** Soft rolling-wave divider. `fill` is the colour of the section BELOW it; the page above shows through. */
export function Wave({ fill, flip = false, variant = 'a', className = '' }: { fill: string; flip?: boolean; variant?: 'a' | 'b' | 'c'; className?: string }) {
  const d = {
    a: 'M0,64 C180,10 330,110 540,70 C760,28 900,100 1100,60 C1250,32 1360,70 1440,52 L1440,120 L0,120 Z',
    b: 'M0,40 C120,90 260,0 420,44 C600,92 720,10 900,52 C1080,94 1260,14 1440,60 L1440,120 L0,120 Z',
    c: 'M0,56 C160,100 300,14 480,56 C660,98 800,18 980,58 C1160,98 1300,30 1440,64 L1440,120 L0,120 Z',
  }[variant];
  return (
    <svg className={`zap-wave ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden style={{ transform: flip ? 'scaleY(-1)' : undefined, marginBottom: '-1px', height: 'clamp(48px, 8vw, 110px)' }}>
      <path d={d} fill={fill} />
    </svg>
  );
}

export function Cloud({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 90" className={className} style={style} aria-hidden>
      <path d="M40 84 C14 84 4 60 24 50 C20 26 52 14 66 32 C74 8 118 6 130 32 C152 22 178 38 170 58 C196 60 192 84 166 84 Z" fill="#fff" opacity="0.85" />
    </svg>
  );
}

export function Sparkle({ className = '', style, color = '#fff' }: { className?: string; style?: React.CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
      <path d="M12 1 L14 10 L23 12 L14 14 L12 23 L10 14 L1 12 L10 10 Z" fill={color} />
    </svg>
  );
}

export function Leaf({ className = '', style, color = '#6fa046', vein = '#3d6b2a' }: { className?: string; style?: React.CSSProperties; color?: string; vein?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} style={style} aria-hidden>
      <path d="M60 4 C112 40 118 108 60 156 C2 108 8 40 60 4 Z" fill={color} />
      <path d="M60 14 L60 148" stroke={vein} strokeWidth="4" strokeLinecap="round" />
      <path d="M60 50 L34 72 M60 78 L30 104 M60 50 L86 72 M60 78 L90 104" stroke={vein} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function Sun({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  const rays = Array.from({ length: 12 });
  return (
    <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden>
      {rays.map((_, i) => (
        <rect key={i} x="76" y="4" width="8" height="26" rx="4" fill="#f6c33b" transform={`rotate(${i * 30} 80 80)`} />
      ))}
      <circle cx="80" cy="80" r="40" fill="#ffd45a" />
      <circle cx="66" cy="74" r="4.5" fill="#1a3a2a" /><circle cx="94" cy="74" r="4.5" fill="#1a3a2a" />
      <path d="M64 92 Q80 108 96 92" stroke="#1a3a2a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <circle cx="56" cy="88" r="6" fill="#ff9b6a" opacity="0.6" /><circle cx="104" cy="88" r="6" fill="#ff9b6a" opacity="0.6" />
    </svg>
  );
}

/** A friendly plate: rice, fish, tomatoes and greens, with a check badge (coach-verified). */
export function Plate({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 360 360" className={className} style={style} aria-hidden>
      <ellipse cx="180" cy="326" rx="120" ry="14" fill="#1a3a2a" opacity="0.12" />
      <circle cx="180" cy="176" r="150" fill="#ffffff" />
      <circle cx="180" cy="176" r="150" fill="none" stroke="#b5c97a" strokeWidth="8" />
      <circle cx="180" cy="176" r="112" fill="#f4f8e3" />
      <path d="M92 170 C92 118 150 96 196 112 C242 128 262 168 240 206 C214 246 130 244 104 206 C96 194 92 182 92 170 Z" fill="#fff6dc" stroke="#e9d9a3" strokeWidth="4" />
      {[[130, 150], [160, 130], [196, 138], [226, 160], [150, 186], [188, 178], [216, 200], [132, 214]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="5" fill="#fff" stroke="#eadfb4" strokeWidth="2" transform={`rotate(${i * 25} ${x} ${y})`} />
      ))}
      <path d="M196 214 C210 190 262 188 282 206 C264 232 216 240 196 214 Z" fill="#f08a4b" />
      <path d="M214 214 L226 204 M232 218 L244 206 M250 218 L262 208" stroke="#c9602a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="258" cy="212" r="3.5" fill="#1a3a2a" />
      <circle cx="120" cy="238" r="20" fill="#e2492f" /><circle cx="120" cy="238" r="13" fill="#f26a50" />
      <circle cx="158" cy="252" r="16" fill="#e2492f" /><circle cx="158" cy="252" r="10" fill="#f26a50" />
      <path d="M96 128 C84 110 100 88 122 96 C118 118 112 128 96 128 Z" fill="#4f9a3a" />
      <path d="M110 96 C124 74 150 80 150 100 C134 108 122 108 110 96 Z" fill="#6fb94a" />
      <circle cx="294" cy="84" r="40" fill="#e2622d" />
      <path d="M276 85 L289 98 L313 72" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/** A little cooking pot with steam, for the footer / how-it-works accents. */
export function Bowl({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 160 140" className={className} style={style} aria-hidden>
      <path d="M20 70 H140 C140 112 112 130 80 130 C48 130 20 112 20 70 Z" fill="#e2622d" />
      <path d="M20 70 H140" stroke="#b54e24" strokeWidth="6" strokeLinecap="round" />
      <path d="M52 56 C44 40 60 34 52 18 M80 56 C72 40 88 34 80 18 M108 56 C100 40 116 34 108 18" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.85" />
    </svg>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1a3a2a]">{children}</span>;
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
export const Icons = {
  camera: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><path d="M8 16h8l3-5h10l3 5h8v22H8z" /><circle cx="24" cy="26" r="7" /><path d="M36 21h1" /></svg>),
  spark: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><path d="M24 6l4.5 12L40 22.5 28.5 27 24 40l-4.5-13L8 22.5 19.5 18z" /><path d="M38 6v6M35 9h6" /></svg>),
  check: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><circle cx="24" cy="24" r="16" /><path d="M16 25l6 6 11-13" /></svg>),
  drop: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><path d="M24 7C16 18 12 24 12 30a12 12 0 0024 0c0-6-4-12-12-23z" /><path d="M18 31c0 4 3 6 6 6" /></svg>),
  chart: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><path d="M8 40V8M8 40h32" /><path d="M14 32l8-9 6 5 10-14" /><circle cx="38" cy="14" r="2" /></svg>),
  chat: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><path d="M8 12h32v20H22l-9 8v-8H8z" /><path d="M16 20h16M16 26h10" /></svg>),
  lock: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><rect x="10" y="21" width="28" height="19" rx="4" /><path d="M16 21v-5a8 8 0 0116 0v5" /><circle cx="24" cy="31" r="2.5" /></svg>),
  gallery: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><rect x="7" y="9" width="34" height="30" rx="4" /><circle cx="18" cy="20" r="4" /><path d="M7 34l10-9 8 7 6-5 10 8" /></svg>),
  text: (<svg viewBox="0 0 48 48" className="h-12 w-12" {...stroke}><rect x="8" y="8" width="32" height="32" rx="5" /><path d="M16 18h16M16 25h16M16 32h9" /></svg>),
};
