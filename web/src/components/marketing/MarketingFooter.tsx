import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PRIMARY_APP_URL } from '@/components/marketing/AppStoreBadges';
import { CONTACT_EMAIL, SUPPORT_PHONE_TEL } from '@/constants/contact';
import { MiraFoodLogo } from '@/components/marketing/MiraFoodLogo';
import { MIcon } from '@/components/zap/MiraIcons';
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
            <MIcon name="instagram" className="h-6 w-6" />
          </SocialIcon>
          <SocialIcon href="https://x.com/vitaway" label="X">
            <MIcon name="x" className="h-5 w-5" />
          </SocialIcon>
          <SocialIcon href={`mailto:${CONTACT_EMAIL}`} label="Email">
            <MIcon name="mail" fill="white" className="h-7 w-7" />
          </SocialIcon>
          <SocialIcon href={`tel:${SUPPORT_PHONE_TEL}`} label="Phone">
            <MIcon name="phone" fill="white" className="h-7 w-7" />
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
