import type { CSSProperties } from 'react';

const INK = '#1a3a2a';
type P = { className?: string; style?: CSSProperties };

/** Sunburst rays radiating from a point, for hero skies. */
export function Sunburst({ className = '', style, cx = 1000, cy = 620, color = '#ffffff', opacity = 0.22 }: P & { cx?: number; cy?: number; color?: string; opacity?: number }) {
  const n = 28;
  const R = 1800;
  const rays = Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = a0 + (Math.PI * 2) / n / 2;
    return `M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} Z`;
  });
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" className={className} style={style} aria-hidden>
      {rays.map((d, i) => <path key={i} d={d} fill={color} opacity={opacity} />)}
    </svg>
  );
}

/** A big billowy cloud bank (layered cumulus) — the bottom of the hero. `fill` = colour of the next section. */
export function CloudBank({ fill = '#f7fbe6', className = '', style }: P & { fill?: string }) {
  const bumps: Array<[number, number, number]> = [
    [60, 200, 70], [170, 170, 90], [300, 190, 80], [420, 150, 100], [560, 185, 85], [690, 140, 105],
    [830, 180, 90], [960, 150, 100], [1100, 185, 85], [1230, 160, 95], [1350, 195, 80], [1440, 175, 70],
  ];
  return (
    <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className={className} style={{ display: 'block', width: '100%', height: 'clamp(150px, 26vw, 360px)', ...style }} aria-hidden>
      <g transform="translate(0,34)" opacity="0.55">{bumps.map(([x, y, r], i) => <circle key={i} cx={x} cy={y - 30} r={r} fill="#ffffff" />)}</g>
      <g transform="translate(0,16)" opacity="0.8">{bumps.map(([x, y, r], i) => <circle key={i} cx={x + 40} cy={y - 14} r={r * 0.9} fill="#eef8cc" />)}</g>
      {bumps.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={fill} />)}
      {bumps.map(([x, y, r], i) => <path key={`l${i}`} d={`M${x - r * 0.7},${y - r * 0.55} A${r * 0.9},${r * 0.9} 0 0 1 ${x + r * 0.1},${y - r * 0.92}`} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />)}
      <rect x="0" y="200" width="1440" height="170" fill={fill} />
    </svg>
  );
}

/** Sticker-style outlined foods (like Zappyo's outlined line art). */
export function Tomato({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <circle cx="50" cy="56" r="36" fill="#ec5b3f" stroke={INK} strokeWidth="4" />
      <path d="M26 44 C32 30 44 26 50 28 C58 26 68 30 74 44" fill="none" stroke="#ff9a82" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <path d="M50 24 C40 14 28 20 24 28 C34 28 42 28 50 24 Z M50 24 C60 12 74 18 76 28 C66 28 58 28 50 24 Z M50 24 L50 10" fill="#5ea83a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
export function Carrot({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 100 140" className={className} style={style} aria-hidden>
      <path d="M50 38 C74 40 80 70 56 128 C52 138 48 138 44 128 C20 70 26 40 50 38 Z" fill="#f28a2e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M38 62 H54 M44 84 H60 M42 104 H54" stroke="#c4631b" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M50 38 C40 22 30 16 28 6 C42 8 50 20 50 38 Z M50 38 C52 18 60 8 72 4 C70 18 60 28 50 38 Z" fill="#5ea83a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}
export function Avocado({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 100 130" className={className} style={style} aria-hidden>
      <path d="M50 6 C70 6 82 36 90 70 C96 100 78 126 50 126 C22 126 4 100 10 70 C18 36 30 6 50 6 Z" fill="#4f9a3a" stroke={INK} strokeWidth="4" />
      <path d="M50 18 C64 18 74 42 80 70 C85 94 72 114 50 114 C28 114 15 94 20 70 C26 42 36 18 50 18 Z" fill="#cfe88a" stroke={INK} strokeWidth="3" />
      <circle cx="50" cy="80" r="20" fill="#b5651d" stroke={INK} strokeWidth="3.5" />
      <path d="M42 72 C44 68 50 66 54 68" stroke="#dba165" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
export function Apple({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 100 110" className={className} style={style} aria-hidden>
      <path d="M50 30 C36 18 8 26 10 58 C12 86 32 104 50 98 C68 104 88 86 90 58 C92 26 64 18 50 30 Z" fill="#e8483a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M30 46 C32 38 38 34 44 34" stroke="#ff9b8a" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M50 30 C50 20 54 12 60 6" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M56 16 C64 6 78 8 82 14 C74 22 62 22 56 16 Z" fill="#5ea83a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Coach mascot behind a plate, checking the food with a magnifier. */
export function CoachScene({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 520 460" className={className} style={style} aria-hidden>
      <ellipse cx="260" cy="438" rx="190" ry="16" fill={INK} opacity="0.12" />
      {/* soft backdrop */}
      <circle cx="260" cy="230" r="205" fill="#e2f0b6" />
      <circle cx="260" cy="230" r="205" fill="none" stroke="#b5c97a" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
      {/* body */}
      <path d="M120 330 C120 262 168 232 260 232 C352 232 400 262 400 330 L400 372 L120 372 Z" fill={INK} stroke={INK} strokeWidth="4" />
      <path d="M222 236 L260 292 L298 236 Z" fill="#ffffff" />
      <path d="M260 292 V372" stroke="#ffffff" strokeWidth="4" opacity="0.5" />
      <circle cx="248" cy="318" r="4" fill="#cfe88a" /><circle cx="248" cy="344" r="4" fill="#cfe88a" />
      {/* head */}
      <rect x="244" y="212" width="32" height="30" rx="10" fill="#7a4a2e" />
      <circle cx="260" cy="170" r="62" fill="#8d5a3b" stroke={INK} strokeWidth="4" />
      <path d="M200 160 C198 108 322 108 320 160 C300 138 220 138 200 160 Z" fill="#2a1a12" />
      <circle cx="238" cy="172" r="7" fill="#fff" /><circle cx="282" cy="172" r="7" fill="#fff" />
      <circle cx="240" cy="173" r="4" fill={INK} /><circle cx="284" cy="173" r="4" fill={INK} />
      <path d="M236 198 Q260 222 284 198" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="222" cy="190" r="8" fill="#e2622d" opacity="0.4" /><circle cx="298" cy="190" r="8" fill="#e2622d" opacity="0.4" />
      {/* chef cap */}
      <path d="M208 120 C196 90 224 70 244 82 C250 62 282 60 288 82 C310 70 332 92 314 120 Z" fill="#ffffff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <rect x="208" y="116" width="106" height="16" rx="6" fill="#ffffff" stroke={INK} strokeWidth="4" />
      {/* arm + magnifier */}
      <path d="M382 300 C418 284 430 252 424 220" stroke={INK} strokeWidth="26" strokeLinecap="round" fill="none" />
      <circle cx="424" cy="212" r="15" fill="#8d5a3b" stroke={INK} strokeWidth="4" />
      <path d="M432 198 L452 168" stroke="#e2622d" strokeWidth="10" strokeLinecap="round" />
      <circle cx="466" cy="146" r="34" fill="#ffffff" fillOpacity="0.55" stroke="#e2622d" strokeWidth="9" />
      <path d="M452 150 L463 161 L482 136" stroke="#e2622d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* plate in front */}
      <ellipse cx="200" cy="396" rx="132" ry="46" fill="#ffffff" stroke="#b5c97a" strokeWidth="6" />
      <ellipse cx="200" cy="394" rx="92" ry="30" fill="#f4f8e3" />
      <ellipse cx="174" cy="388" rx="40" ry="17" fill="#fff6dc" stroke="#e9d9a3" strokeWidth="3" />
      <ellipse cx="236" cy="396" rx="26" ry="11" fill="#f08a4b" />
      <circle cx="150" cy="406" r="11" fill="#ec5b3f" stroke={INK} strokeWidth="3" /><circle cx="204" cy="372" r="9" fill="#5ea83a" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

/** Rolling hills landscape with a rising fruit-sun. Used as the footer scene. */
export function Landscape({ className = '', style }: P) {
  const trees: Array<[number, number, number]> = [[250, 372, 1], [520, 340, 0.8], [1010, 352, 0.9], [1290, 330, 1.1], [150, 440, 1.2], [1180, 430, 1.25]];
  const flowers: Array<[number, number]> = [[110, 520], [300, 540], [470, 560], [760, 548], [980, 552], [1230, 540], [1370, 520], [620, 566]];
  return (
    <svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f4a8" /><stop offset="0.55" stopColor="#fff6c9" /><stop offset="1" stopColor="#f3f6b4" /></linearGradient>
        <linearGradient id="ls-h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9e65a" /><stop offset="1" stopColor="#a6d03a" /></linearGradient>
        <linearGradient id="ls-h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fcf3a" /><stop offset="1" stopColor="#7cb52a" /></linearGradient>
        <linearGradient id="ls-h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb82e" /><stop offset="1" stopColor="#5f9a1f" /></linearGradient>
        <radialGradient id="ls-glow" cx="50%" cy="100%" r="60%"><stop offset="0" stopColor="#fff9c0" stopOpacity="0.95" /><stop offset="1" stopColor="#fff9c0" stopOpacity="0" /></radialGradient>
        <pattern id="ls-stripes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><rect width="26" height="13" fill="#000" opacity="0.05" /></pattern>
      </defs>
      <rect width="1440" height="640" fill="url(#ls-sky)" />
      {/* light rays */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (-Math.PI * 0.95) + (i / 15) * Math.PI * 0.9;
        const x2 = 720 + 1400 * Math.cos(a), y2 = 400 + 1400 * Math.sin(a);
        const a2 = a + 0.05;
        return <path key={i} d={`M720,400 L${x2},${y2} L${720 + 1400 * Math.cos(a2)},${400 + 1400 * Math.sin(a2)} Z`} fill="#ffffff" opacity="0.28" />;
      })}
      <circle cx="720" cy="400" r="260" fill="url(#ls-glow)" />
      {/* far hill with fields */}
      <path d="M0,380 C200,330 420,320 640,350 C860,380 1060,320 1260,340 C1340,348 1400,360 1440,352 L1440,640 L0,640 Z" fill="url(#ls-h1)" />
      <path d="M0,380 C200,330 420,320 640,350 C860,380 1060,320 1260,340 C1340,348 1400,360 1440,352 L1440,640 L0,640 Z" fill="url(#ls-stripes)" />
      {/* the fruit-sun */}
      <g transform="translate(720 330)">
        <path d="M-150,40 C-150,-60 -80,-130 0,-130 C80,-130 150,-60 150,40 Z" fill="#f59a3c" stroke="#b86a1d" strokeWidth="5" />
        <path d="M-120,30 C-120,-40 -70,-100 0,-104 C60,-100 110,-48 118,20" fill="none" stroke="#ffc680" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
        {[[-70, -40], [-20, -70], [40, -50], [80, -10], [-100, -2], [10, -20], [-45, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill="#c97a26" opacity="0.7" />)}
        <path d="M-6,-128 C-40,-166 -92,-160 -112,-132 C-80,-110 -36,-110 -6,-128 Z" fill="#2f8a3d" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-6,-128 C-52,-136 -84,-140 -108,-134" stroke="#1d6a2b" strokeWidth="3" fill="none" />
        <path d="M-4,-130 L8,-158" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {[[70, -108, 1], [112, -78, 0.8]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-17" rx="9" ry="17" fill="#fffbe6" stroke="#e9d9a3" strokeWidth="2" transform={`rotate(${r})`} />)}
            <circle r="6" fill="#f6c33b" />
          </g>
        ))}
      </g>
      {/* birds */}
      {[[330, 250], [370, 270], [1110, 240], [1150, 262]].map(([x, y], i) => <path key={i} d={`M${x},${y} q10,-10 20,0 q10,-10 20,0`} stroke="#8a6a3a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />)}
      {/* mid hill */}
      <path d="M0,470 C180,400 360,420 560,450 C780,484 980,410 1180,430 C1300,442 1380,470 1440,460 L1440,640 L0,640 Z" fill="url(#ls-h2)" />
      <path d="M0,470 C180,400 360,420 560,450 C780,484 980,410 1180,430 C1300,442 1380,470 1440,460 L1440,640 L0,640 Z" fill="url(#ls-stripes)" opacity="0.7" />
      {/* path */}
      <path d="M980,470 C1060,490 1140,500 1260,486 C1340,478 1400,486 1440,500 L1440,540 C1380,530 1320,526 1250,532 C1140,544 1040,520 980,470 Z" fill="#f2e08f" opacity="0.9" />
      {/* trees */}
      {trees.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x="-4" y="26" width="8" height="26" rx="3" fill="#6a4a22" />
          <ellipse cx="0" cy="6" rx="24" ry="38" fill="#5f9a1f" />
          <ellipse cx="-6" cy="0" rx="13" ry="28" fill="#79b52f" opacity="0.8" />
        </g>
      ))}
      {/* front hill */}
      <path d="M0,540 C120,490 260,500 400,528 C560,560 700,520 860,520 C1040,520 1180,560 1320,530 C1380,518 1420,520 1440,526 L1440,640 L0,640 Z" fill="url(#ls-h3)" />
      {/* bushes */}
      {[[60, 548, 60], [250, 560, 46], [610, 572, 54], [980, 566, 50], [1330, 556, 62]].map(([x, y, r], i) => (
        <g key={i}><circle cx={x} cy={y} r={r} fill="#4f8f1a" /><circle cx={x + r * 0.55} cy={y + 6} r={r * 0.75} fill="#5f9f22" /><circle cx={x - r * 0.6} cy={y + 10} r={r * 0.65} fill="#468414" /></g>
      ))}
      {/* flowers */}
      {flowers.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0,0 V26" stroke="#3f7a14" strokeWidth="3" />
          {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-8" rx="5" ry="9" fill="#fffbe6" stroke="#e9d9a3" strokeWidth="1.5" transform={`rotate(${r})`} />)}
          <circle r="3.5" fill="#f6c33b" />
        </g>
      ))}
    </svg>
  );
}
