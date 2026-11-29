import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PRIMARY_APP_URL } from '@/components/marketing/AppStoreBadges';
import { CONTACT_EMAIL, SUPPORT_PHONE_TEL } from '@/constants/contact';
import { MiraFoodLogo } from '@/components/marketing/MiraFoodLogo';
import { Landscape } from '@/components/zap/Scenes';
import { Wave } from '@/components/zap/Art';

const legalLinks = [
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/medical-disclaimer', label: 'Disclaimer' },
  { to: '/cookie-policy', label: 'Cookies' },
];

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fff3c4] text-[#e2622d] shadow-[0_4px_0_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-0.5">
      {children}
    </a>
  );
}

export function MarketingFooter({ above = '#f7fbe6' }: { above?: string }) {
  const year = new Date().getFullYear();
  const nav = [
    { to: '/', label: 'Home' },
    { to: '/for-patients', label: 'Patients' },
    { to: '/for-coaches', label: 'Coaches' },
    { to: '/for-clinics', label: 'Clinics' },
    { to: '/support', label: 'Support' },
  ];

  return (
    <footer className="relative mt-auto overflow-hidden" style={{ background: 'linear-gradient(180deg, #e8f4a8 0%, #e8f4a8 38%, #6aa623 100%)' }}>
      <div className="relative z-10 text-center">
        <div style={{ background: above }}><Wave fill="#e8f4a8" variant="b" /></div>
        <div className="zap-wrap pt-14 sm:pt-20">
          <h2 className="zap-h text-5xl sm:text-6xl" style={{ color: '#e2622d' }}>Join the MiraFood movement</h2>
          <p className="mx-auto mt-3 max-w-xl text-base font-bold leading-relaxed sm:text-lg" style={{ color: '#1a3a2a' }}>
            More and more people are making the switch to coach-verified nutrition. Get the app and see what your plate is really made of.
          </p>
          <a href={PRIMARY_APP_URL} target="_blank" rel="noopener noreferrer" className="zap-pill mt-6">Get the app</a>
        </div>
      </div>

      <div className="relative z-0 -mt-8">
        <Landscape className="block h-[300px] w-full sm:h-[440px] lg:h-[560px]" />
        <div className="absolute inset-x-0 bottom-[22%] flex justify-center gap-3 sm:bottom-[26%]">
          <SocialIcon href="https://www.instagram.com/vitaway" label="Instagram">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg>
          </SocialIcon>
          <SocialIcon href="https://x.com/vitaway" label="X">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.717-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          </SocialIcon>
          <SocialIcon href={`mailto:${CONTACT_EMAIL}`} label="Email">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 8l8 6 8-6" /></svg>
          </SocialIcon>
          <SocialIcon href={`tel:${SUPPORT_PHONE_TEL}`} label="Phone">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
          </SocialIcon>
        </div>
      </div>

      <div className="relative z-10 -mt-1 px-5 pb-8 pt-4 text-center" style={{ background: 'linear-gradient(180deg, #5f9a1f 0%, #4a8a1a 100%)' }}>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2" aria-label="Footer">
          {nav.map((l) => (
            <Link key={l.to} to={l.to} className="zap-h text-3xl transition-transform hover:-translate-y-0.5" style={{ color: '#fffbe6', textShadow: '0 2px 0 #2f5a14' }}>{l.label}</Link>
          ))}
        </nav>
        <p className="mt-4 text-xs font-bold text-white/90">
          © {year} Vitaway. All rights reserved.{' '}
          {legalLinks.map((l, i) => (
            <span key={l.to}>
              <Link to={l.to} className="underline-offset-2 hover:underline">{l.label}</Link>
              {i < legalLinks.length - 1 ? <span className="mx-1.5 opacity-70">|</span> : null}
            </span>
          ))}
        </p>
        <p className="mt-2 text-xs font-semibold text-white/80">MiraFood is not a medical device. A Vitaway Health service.</p>
        <p className="mt-1 text-sm font-extrabold text-white">Built by <a href="https://keyypress.com" target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4" style={{ color: '#fffbe6' }}>KEYYPRESS</a></p>
        <div className="mt-3 flex justify-center"><MiraFoodLogo variant="light" /></div>
      </div>
    </footer>
  );
}
