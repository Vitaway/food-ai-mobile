import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { MarketingFooter } from '@/components/marketing/MarketingFooter';
import { AppStoreBadges } from '@/components/marketing/AppStoreBadges';

const mainNav = [
  { to: '/for-patients', label: 'Patients' },
  { to: '/for-coaches', label: 'Coaches' },
  { to: '/for-clinics', label: 'Clinics' },
  { to: '/support', label: 'Support' },
];

const HIDE_PRE_FOOTER_PATHS = [
  '/support',
  '/for-patients',
  '/for-coaches',
  '/for-clinics',
  '/clinical-evidence',
  '/legal',
  '/privacy',
  '/terms',
  '/medical-disclaimer',
  '/cookie-policy',
  '/delete-account',
];

export function MarketingShell() {
  const location = useLocation();
  const hidePreFooterCta = HIDE_PRE_FOOTER_PATHS.includes(location.pathname);

  const isHome = location.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="zap min-h-screen">
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6" style={{ background: 'transparent' }}>
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 rounded-full bg-white/95 py-2 pl-4 pr-2 shadow-[0_6px_0_rgba(26,58,42,0.12),0_14px_30px_rgba(26,58,42,0.14)] backdrop-blur sm:pl-6">
          <Link to="/" className="flex items-center gap-2" aria-label="MiraFood by Vitaway">
            <img src="/mirafood-logo.png" alt="" className="h-9 w-9 rounded-xl object-contain" aria-hidden />
            <span className="zap-h text-[1.9rem] leading-none" style={{ color: '#1a3a2a' }}>MiraFood</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {mainNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'rounded-full px-4 py-2 text-[15px] font-extrabold transition-all',
                  location.pathname === item.to ? 'bg-[#cfe88a] text-[#1a3a2a]' : 'text-[#1a3a2a] hover:-translate-y-0.5 hover:bg-[#f1f8d2]',
                )}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link to="/login" className="hidden rounded-full px-4 py-2 text-[15px] font-extrabold text-[#1a3a2a] hover:bg-[#f1f8d2] sm:inline-flex">Login</Link>
            <Link to="/register" className="zap-pill" style={{ padding: '0.55rem 1.3rem', fontSize: '0.95rem', boxShadow: '0 4px 0 #c94f1e' }}>Get started</Link>
            <button type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f8d2] text-[#1a3a2a] md:hidden">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">{menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="mx-auto mt-2 max-w-[1120px] rounded-3xl bg-white p-3 shadow-[0_14px_30px_rgba(26,58,42,0.18)] md:hidden" aria-label="Mobile">
            {[...mainNav, { to: '/login', label: 'Login' }].map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className="block rounded-2xl px-4 py-3 text-base font-extrabold text-[#1a3a2a] hover:bg-[#f1f8d2]">{item.label}</Link>
            ))}
          </nav>
        ) : null}
      </header>

      <main className="relative -mt-[68px]">
        {isHome ? (
          <Outlet />
        ) : (
          <div className="zap-inner" style={{ background: '#f7fbe6' }}>
            <Outlet />
          </div>
        )}
      </main>

      {!hidePreFooterCta && !isHome ? (
        <section className="px-5 pb-10 pt-4 sm:px-8" style={{ background: '#e2f0b6' }}>
          <div className="mx-auto flex max-w-[1080px] flex-col items-center gap-6 rounded-[2rem] bg-mira-green px-6 py-10 text-center text-white sm:flex-row sm:justify-between sm:text-left">
            <div className="max-w-md">
              <h2 className="zap-h text-4xl">Get MiraFood on your phone</h2>
              <p className="mt-2 text-sm font-semibold text-white/75 sm:text-base">
                Snap meals, track macros, and get coach-verified nutrition.
              </p>
            </div>
            <AppStoreBadges />
          </div>
        </section>
      ) : null}

      <MarketingFooter above="#f7fbe6" />
    </div>
  );
}
