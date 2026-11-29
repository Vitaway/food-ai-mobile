import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SocialAuthButtons } from '@/features/auth/components/SocialAuthButtons';
import { Cloud, Sparkle } from '@/components/zap/Art';
import { Apple, Avocado, CloudBank, CoachScene, Sunburst, Tomato } from '@/components/zap/Scenes';

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  brandLine?: string;
  /** Show Google / Apple continue buttons (default true). */
  showSocial?: boolean;
};

/** Illustrated auth page: sky + sunburst + cloud bank, a coach mascot and a rounded form card. */
export function AuthLayout({ title, subtitle, children, actions, footer, showSocial = true }: AuthLayoutProps) {
  return (
    <div className="zap zap-auth relative flex min-h-screen flex-col overflow-hidden" style={{ background: 'linear-gradient(180deg, #bfe6ff 0%, #d9f0c0 48%, #cfe88a 100%)' }}>
      <Sunburst className="absolute inset-0 h-full w-full" cx={720} cy={640} opacity={0.26} />
      <Cloud className="absolute left-[-30px] top-24 hidden w-52 sm:block" />
      <Cloud className="absolute right-[3%] top-16 hidden w-44 sm:block" />
      <Sparkle className="absolute left-[12%] top-[30%] h-4 w-4" />
      <Sparkle className="absolute right-[14%] top-[52%] h-5 w-5" />

      <header className="relative z-10 mx-auto flex w-full max-w-[1120px] items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center gap-2" aria-label="MiraFood by Vitaway">
          <img src="/mirafood-logo.png" alt="" className="h-10 w-10 rounded-xl object-contain" aria-hidden />
          <span className="zap-h text-[2.1rem] leading-none" style={{ color: '#1a3a2a' }}>MiraFood</span>
        </Link>
        <Link to="/" className="rounded-full bg-white/90 px-4 py-2 text-sm font-extrabold text-[#1a3a2a] shadow-[0_4px_0_rgba(26,58,42,0.12)] hover:-translate-y-0.5">Back to site</Link>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1120px] flex-1 items-center gap-6 px-5 pb-32 pt-2 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-12">
        <div className="relative hidden lg:block">
          <h2 className="zap-h text-[4.4rem] text-white" style={{ textShadow: '0 3px 0 #2f7fb0, 0 12px 26px rgba(26,58,42,0.28)' }}>
            Eat smarter,<br />live better!
          </h2>
          <p className="mt-3 max-w-sm text-lg font-bold" style={{ color: '#1a3a2a' }}>Log meals, get them checked by a real nutrition coach and see your progress.</p>
          <div className="relative mt-4 w-full max-w-[24rem]">
            <CoachScene className="w-full" />
            <Avocado className="absolute -left-6 top-4 w-14" style={{ transform: 'rotate(-14deg)' }} />
            <Tomato className="absolute right-2 top-0 w-14" style={{ transform: 'rotate(10deg)' }} />
            <Apple className="absolute -right-6 bottom-16 w-12" style={{ transform: 'rotate(14deg)' }} />
          </div>
        </div>

        <div className="mx-auto w-full max-w-md rounded-[2rem] bg-white p-7 shadow-[0_10px_0_rgba(26,58,42,0.12),0_24px_50px_rgba(26,58,42,0.2)] sm:p-9">
          <h1 className="zap-h text-5xl" style={{ color: '#e2622d' }}>{title}</h1>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-[#2f4536] sm:text-base">{subtitle}</p>

          <div className="mt-7">{children}</div>
          {actions ? <div className="mt-7">{actions}</div> : null}
          {showSocial ? <div className="mt-6"><SocialAuthButtons /></div> : null}
          {footer ? <div className="mt-6 text-center text-sm font-semibold text-[#2f4536]">{footer}</div> : null}
        </div>
      </div>

      <CloudBank fill="#f7fbe6" className="absolute inset-x-0 bottom-0 z-0" />
      <div className="relative z-10 px-5 pb-4 text-center text-xs font-extrabold" style={{ color: '#1a3a2a' }}>
        MiraFood by Vitaway · Built by <a href="https://keyypress.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">KEYYPRESS</a>
      </div>
    </div>
  );
}
