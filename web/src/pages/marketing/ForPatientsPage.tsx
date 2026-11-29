import { Link } from 'react-router-dom';
import { Apple, Avocado, Carrot, CoachScene, Sunburst, Tomato } from '@/components/zap/Scenes';
import { PRIMARY_APP_URL, AppStoreBadgesLight } from '@/components/marketing/AppStoreBadges';
import { AudienceQASection } from '@/components/marketing/AudienceQASection';
import { MarketingPageHero } from '@/components/marketing/MarketingPageHero';
import { patientFaqs } from '@/constants/marketingContent';
import { appImage } from '@/constants/appImages';

const patientSteps = [
  {
    title: 'Download & register',
    desc: 'Create your account and receive a Vitaway patient file ID linked to your health profile.',
  },
  {
    title: 'Log meals your way',
    desc: 'Photo, gallery, or text; add notes when the picture needs context.',
  },
  {
    title: 'Coach reviews every meal',
    desc: 'AI estimates nutrition first; your coach approves before it counts in your diary.',
  },
  {
    title: 'Track & improve',
    desc: 'Macros, water, streaks, and insights help you stay on goal between visits.',
  },
];

export function ForPatientsPage() {
  return (
    <div>
      <MarketingPageHero
        title="For patients"
        description="Snap your meals, understand your nutrition, and trust what’s in your diary; because a coach verifies every approved entry."
      />

      <section className="px-1 py-12 sm:px-2">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-mira-green">
              Your nutrition, verified
            </h2>
            <p className="mt-4 text-base leading-relaxed text-mira-muted">
              MiraFood is built for people who want more than a calorie counter. AI makes logging
              fast; your coach makes the numbers trustworthy.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-mira-muted">
              <li className="flex gap-2">
                <span className="text-mira-green">✓</span>
                Patient file ID for your care team
              </li>
              <li className="flex gap-2">
                <span className="text-mira-green">✓</span>
                Meals count toward your totals only after a coach approves them
              </li>
              <li className="flex gap-2">
                <span className="text-mira-green">✓</span>
                Personalized macro and water targets from onboarding
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PRIMARY_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mira-btn mira-btn--black">
                Download the app
              </a>
              <Link to="/clinical-evidence" className="mira-btn mira-btn--outline">
                How we work
              </Link>
            </div>
          </div>
          <div className="relative mx-auto flex h-[26rem] w-full max-w-md items-end justify-center sm:h-[32rem]">
            <div className="absolute bottom-0 h-[88%] w-[96%] rounded-full" style={{ background: 'radial-gradient(circle, #cfe88a 0%, #e2f0b6 68%, rgba(226,240,182,0) 74%)' }} />
            <Avocado className="absolute left-[0%] top-[6%] w-16" style={{ transform: 'rotate(-14deg)' }} />
            <Tomato className="absolute right-[2%] top-[2%] w-16" style={{ transform: 'rotate(10deg)' }} />
            <Carrot className="absolute left-[-2%] bottom-[14%] z-20 w-12" style={{ transform: 'rotate(-24deg)' }} />
            <Apple className="absolute right-[-2%] bottom-[18%] z-20 w-14" style={{ transform: 'rotate(14deg)' }} />
            <img src={appImage('home').src} alt={appImage('home').alt} width={400} height={866} className="absolute bottom-0 left-[8%] w-[46%] max-w-[210px] drop-shadow-[0_18px_28px_rgba(26,58,42,0.3)]" style={{ transform: 'rotate(-7deg)' }} />
            <img src={appImage('logMeal').src} alt={appImage('logMeal').alt} width={400} height={866} className="absolute bottom-5 right-[8%] z-10 w-[48%] max-w-[225px] drop-shadow-[0_18px_28px_rgba(26,58,42,0.3)]" style={{ transform: 'rotate(6deg)' }} />
          </div>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-center">How it works for you</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-lg font-bold opacity-85">Four easy steps from first photo to trusted nutrition.</p>
        <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <svg className="pointer-events-none absolute left-[6%] top-8 hidden h-6 w-[88%] lg:block" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden>
            <path d="M0,12 C125,-6 125,30 250,12 S375,-6 500,12 S625,30 750,12 S875,-6 1000,12" fill="none" stroke="#b5c97a" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
          </svg>
          {patientSteps.map((step, index) => (
            <div key={step.title} className="zap-card-pop relative rounded-[2rem] bg-white p-6 pt-12 text-center shadow-[0_8px_0_rgba(26,58,42,0.1)]">
              <span className="zap-h absolute -top-7 left-1/2 inline-flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full text-4xl text-white" style={{ background: ['#e2622d', '#1a3a2a', '#5ea83a', '#f0a22e'][index % 4], boxShadow: '0 5px 0 rgba(26,58,42,0.2)' }}>
                {index + 1}
              </span>
              <h3 className="zap-h text-3xl" style={{ color: '#1a3a2a' }}>{step.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-relaxed opacity-85">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-12 text-center sm:px-12" style={{ background: 'linear-gradient(180deg, #ffe9a8 0%, #ffd27a 100%)', boxShadow: '0 12px 0 rgba(26,58,42,0.12)' }}>
          <Sunburst className="absolute inset-0 h-full w-full" cx={720} cy={700} color="#ffffff" opacity={0.3} />
          <div className="relative z-10 mx-auto grid max-w-3xl items-center gap-6 md:grid-cols-[1fr_auto] md:text-left">
            <div>
              <h2 className="text-[#e2622d]">Ready to start?</h2>
              <p className="mt-3 text-lg font-bold" style={{ color: '#1a3a2a' }}>
                Available on iPhone and Android. Search &quot;MiraFood Vitaway&quot; in your app store.
              </p>
              <div className="mt-6 flex justify-center md:justify-start"><AppStoreBadgesLight /></div>
              <p className="mt-5 text-sm font-bold" style={{ color: '#1a3a2a' }}>
                Questions? <Link to="/support" className="underline underline-offset-2">Visit support</Link>
              </p>
            </div>
            <CoachScene className="mx-auto hidden w-56 md:block" />
          </div>
        </div>
      </section>

      <AudienceQASection items={patientFaqs} />
    </div>
  );
}
