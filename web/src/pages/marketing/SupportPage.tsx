import { CONTACT_EMAIL, SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL } from '@/constants/contact';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { MIcon } from '@/components/zap/MiraIcons';
import { ContactFormCard } from '@/components/marketing/ContactFormCard';
import { MarketingPageHero } from '@/components/marketing/MarketingPageHero';
import { CoachScene } from '@/components/zap/Scenes';
import { supportFaqsExtra } from '@/constants/marketingContent';

const faqs = [
  {
    q: 'How do I download MiraFood?',
    a: 'MiraFood is available on the Apple App Store and Google Play. Search "MiraFood Vitaway" in your store to install the app.',
  },
  {
    q: 'How does coach review work?',
    a: 'After you log a meal, AI analyzes it and sends it to a nutrition coach. Meals stay hidden in your diary until a coach approves the nutrition data.',
  },
  {
    q: 'Is MiraFood a replacement for a dietitian or doctor?',
    a: 'No. MiraFood is an educational tool. Always consult a healthcare professional for medical advice. See our medical disclaimer.',
  },
  {
    q: 'How do I delete my account?',
    a: 'Open MiraFood → Profile → Data & privacy → Delete account. Or use the web form at mirafood.vitaway.org/delete-account if you cannot open the app.',
  },
  {
    q: 'What permissions does the app need?',
    a: 'Camera and photo library (meal logging), notifications (meal updates and reminders), and optionally biometrics (app lock).',
  },
  ...supportFaqsExtra,
];

export function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <MarketingPageHero
        title="Support"
        description="Help with the app, coach accounts, and your data."
      />

      <section className="py-10">
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: <MIcon name="mail" fill="white" className="h-9 w-9" />, bg: '#e2f0b6', title: 'Email us', text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
            { icon: <MIcon name="phone" fill="white" className="h-9 w-9" />, bg: '#ffe9c2', title: 'Call or WhatsApp', text: SUPPORT_PHONE_DISPLAY, href: `tel:${SUPPORT_PHONE_TEL}` },
            { icon: <MIcon name="coach" fill="lime" className="h-9 w-9" />, bg: '#d6ecff', title: 'Coach dashboard', text: 'Open coach login', to: '/login' },
          ].map((c) => {
            const inner = (
              <>
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl text-[#1a3a2a] [&>svg]:h-9 [&>svg]:w-9" style={{ background: c.bg }}>{c.icon}</span>
                <h3 className="zap-h mt-4 text-3xl" style={{ color: '#e2622d' }}>{c.title}</h3>
                <p className="mt-1 break-all text-base font-extrabold text-[#1a3a2a]">{c.text}</p>
              </>
            );
            const cls = 'zap-card-pop block rounded-[1.75rem] bg-white p-6 text-center shadow-[0_8px_0_rgba(26,58,42,0.1)] flex flex-col items-center';
            return c.to ? <Link key={c.title} to={c.to} className={cls}>{inner}</Link> : <a key={c.title} href={c.href} className={cls}>{inner}</a>;
          })}
        </div>
      </section>

      <section className="pb-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <ContactFormCard defaultTopic="Technical support" />
          <div className="hidden text-center lg:block">
            <CoachScene className="mx-auto w-full max-w-sm" />
            <p className="zap-h mt-2 text-4xl" style={{ color: '#1a3a2a' }}>We reply within 2 business days</p>
            <p className="mt-1 text-sm font-bold opacity-80">Real people from the Vitaway care team read every message.</p>
          </div>
        </div>
      </section>

      <section className="pb-14">
        <h2 className="text-center">Frequently asked questions</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-base font-bold opacity-80">
          Quick answers about downloading MiraFood, coach review, privacy, and your account.
        </p>
        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="rounded-[1.5rem] bg-white shadow-[0_6px_0_rgba(26,58,42,0.1)]" style={{ borderLeft: `8px solid ${['#cfe88a', '#ffb98a', '#9fd3f5', '#ffc4b3'][i % 4]}` }}>
                <button type="button" onClick={() => setOpenIndex(open ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={open}>
                  <span className="text-base font-extrabold sm:text-lg" style={{ color: '#1a3a2a' }}>{item.q}</span>
                  <MIcon name="plus" fill={open ? 'peach' : 'lime'} className={cn('h-9 w-9 shrink-0 transition-transform', open && 'rotate-45')} />
                </button>
                {open ? <p className="px-5 pb-5 text-sm font-semibold leading-relaxed text-[#2f4536]">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
