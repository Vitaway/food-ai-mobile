import { Link } from 'react-router-dom';
import { AppStoreBadgesLight, PRIMARY_APP_URL } from '@/components/marketing/AppStoreBadges';
import { TestimonialsSection } from '@/components/marketing/TestimonialsSection';
import { Cloud, Icons, Leaf, Sparkle, Wave } from '@/components/zap/Art';
import { FeatureCard } from '@/components/zap/Cards';
import { MIcon } from '@/components/zap/MiraIcons';
import { Apple, Avocado, Carrot, CloudBank, CoachScene, Sunburst, Tomato } from '@/components/zap/Scenes';
import { useReveal } from '@/components/zap/useReveal';
import { differentiators, impactStats } from '@/constants/marketingContent';
import { appImage } from '@/constants/appImages';

const GREEN = '#1a3a2a';
const LIME = '#cfe88a';
const CREAM = '#f7fbe6';
const MINT = '#e2f0b6';

const ways = [
  { icon: Icons.camera, title: 'Snap it', text: 'Point your camera at the plate. AI spots the foods and estimates portions in seconds.' },
  { icon: Icons.gallery, title: 'Pick a photo', text: 'Already took a picture earlier? Choose it from your gallery and send it in.' },
  { icon: Icons.text, title: 'Just describe it', text: 'No photo? Type what you ate. Great for quick snacks and for every age and setting.' },
];

const strip = [
  { icon: Icons.spark, label: 'Instant AI estimate' },
  { icon: Icons.check, label: 'Coach-verified' },
  { icon: Icons.chart, label: 'Macros & trends' },
  { icon: Icons.drop, label: 'Water tracking' },
  { icon: Icons.chat, label: 'Chat with your coach' },
  { icon: Icons.lock, label: 'Private by design' },
];

const diffIcons = [Icons.check, Icons.chat, Icons.spark, Icons.chart, Icons.lock, Icons.gallery];
const diffColors = [
  { bg: '#cfe88a', ink: '#1a3a2a' },
  { bg: '#ffd9a8', ink: '#7a3a0a' },
  { bg: '#e2f0b6', ink: '#1a3a2a' },
  { bg: '#ffe9a8', ink: '#6a4a00' },
  { bg: '#d6ecff', ink: '#12426a' },
  { bg: '#ffd1c4', ink: '#7a2a14' },
];
const diff = differentiators.map((d, i) => ({ title: d.title, desc: d.desc, icon: diffIcons[i % diffIcons.length], color: diffColors[i % diffColors.length] }));

function DiffCard({ d, i, align }: { d: (typeof diff)[number]; i: number; align: 'left' | 'right' }) {
  return (
    <div className="zap-reveal zap-card-pop flex items-start gap-4 rounded-[1.75rem] bg-white p-5 text-left shadow-[0_8px_0_rgba(26,58,42,0.1)]" style={{ transitionDelay: `${i * 70}ms`, flexDirection: align === 'right' ? 'row' : 'row' }}>
      <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl [&>svg]:h-9 [&>svg]:w-9" style={{ background: d.color.bg, color: d.color.ink }}>{d.icon}</span>
      <div>
        <h3 className="zap-h text-[1.7rem]" style={{ color: '#1a3a2a' }}>{d.title}</h3>
        <p className="mt-1 text-sm font-semibold leading-relaxed opacity-80">{d.desc}</p>
      </div>
    </div>
  );
}

export function HomePage() {
  useReveal();
  const home = appImage('home');
  const log = appImage('logMeal');
  const insights = appImage('insights');

  return (
    <div className="zap">
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #bfe6ff 0%, #d9f0c0 38%, #cfe88a 100%)' }}>
        <Sunburst className="absolute inset-0 h-full w-full" cx={1010} cy={560} opacity={0.3} />
        <Cloud className="absolute left-[-30px] top-24 hidden w-52 opacity-90 sm:block" />
        <Cloud className="absolute right-[3%] top-8 hidden w-44 opacity-90 sm:block" />
        <Sparkle className="absolute left-[9%] top-[30%] h-4 w-4" />
        <Sparkle className="absolute left-[46%] top-[14%] h-3 w-3" />
        <Sparkle className="absolute right-[10%] top-[40%] h-5 w-5" />
        <Sparkle className="absolute left-[30%] top-[62%] h-3 w-3" />

        <div className="zap-wrap relative z-10 grid items-center gap-6 pb-28 pt-24 sm:pb-44 md:grid-cols-[1fr_1.05fr] md:pt-28">
          <div className="text-center md:text-left">
            <h1 className="zap-h text-[3.4rem] text-white sm:text-[4.6rem] lg:text-[5.6rem]" style={{ textShadow: '0 3px 0 #2f7fb0, 0 12px 26px rgba(26,58,42,0.28)' }}>
              Snap it. Log it.<br />Get it checked!
            </h1>
            <p className="mx-auto mt-5 max-w-md text-lg font-bold leading-relaxed md:mx-0" style={{ color: GREEN }}>
              We make healthy eating simple: take a photo or describe your meal, see an AI estimate in seconds, and a real nutrition coach reviews every entry before it counts.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <a href={PRIMARY_APP_URL} target="_blank" rel="noopener noreferrer" className="zap-pill">Get the app</a>
              <a href="#how" className="zap-pill zap-pill--ghost">See how it works</a>
            </div>
            <div className="mt-6 flex justify-center md:justify-start"><AppStoreBadgesLight /></div>
          </div>

          <div className="relative mx-auto flex h-[24rem] w-full max-w-lg items-end justify-center sm:h-[33rem]">
            <Avocado className="absolute left-[2%] top-[4%] w-16 sm:w-20" style={{ transform: 'rotate(-14deg)' }} />
            <Tomato className="absolute right-[4%] top-[2%] w-16 sm:w-20" style={{ transform: 'rotate(10deg)' }} />
            <Apple className="absolute right-[-2%] bottom-[22%] z-20 w-14 sm:w-[4.5rem]" style={{ transform: 'rotate(14deg)' }} />
            <Carrot className="absolute left-[-1%] bottom-[16%] z-20 w-12 sm:w-16" style={{ transform: 'rotate(-26deg)' }} />
            <img src={home.src} alt={home.alt} width={400} height={866} className="absolute bottom-0 left-[6%] w-[46%] max-w-[225px] drop-shadow-[0_18px_28px_rgba(26,58,42,0.35)]" style={{ transform: 'rotate(-8deg)' }} />
            <img src={log.src} alt={log.alt} width={400} height={866} className="absolute bottom-6 right-[6%] z-10 w-[50%] max-w-[245px] drop-shadow-[0_18px_28px_rgba(26,58,42,0.35)]" style={{ transform: 'rotate(6deg)' }} />
          </div>
        </div>
        <CloudBank fill={CREAM} className="absolute inset-x-0 bottom-0" />
      </section>

      {/* A REAL COACH */}
      <section id="how" className="relative" style={{ background: CREAM }}>
        <div className="zap-wrap grid items-center gap-10 pb-12 pt-0 md:grid-cols-2 md:pb-16">
          <div className="zap-reveal relative mx-auto w-full max-w-md">
            <CoachScene className="w-full" />
            <Sparkle className="absolute left-2 top-6 h-5 w-5" color="#f6c33b" />
            <Sparkle className="absolute right-6 bottom-20 h-4 w-4" color="#f6c33b" />
          </div>
          <div className="zap-reveal text-center md:text-left">
            <h2 className="zap-h text-5xl sm:text-6xl" style={{ color: '#e2622d' }}>A real coach checks every plate</h2>
            <p className="mt-5 text-lg font-bold leading-relaxed">
              AI is fast, but food is personal. That is why every estimate is tagged <b>Under review</b> until a nutrition coach looks at it, fixes what needs fixing and turns it to <b>Verified</b>.
            </p>
            <p className="mt-4 text-base font-semibold leading-relaxed opacity-80">
              Meal logging, AI analysis, coach review, macros, water and insights, connected in one app.
            </p>
            <Link to="/for-patients" className="zap-pill zap-pill--green mt-7">Learn more</Link>
          </div>
        </div>
        <Wave fill={LIME} variant="b" />
      </section>

      {/* CHOOSE HOW YOU LOG */}
      <section className="relative" style={{ background: LIME }}>
        <Sparkle className="absolute left-[8%] top-10 h-4 w-4" color="#fff" />
        <Sparkle className="absolute right-[10%] top-24 h-5 w-5" color="#fff" />
        <div className="zap-wrap pb-6 pt-2 text-center">
          <h2 className="zap-reveal zap-h text-5xl sm:text-6xl" style={{ color: GREEN }}>Choose how you log</h2>
          <p className="zap-reveal mx-auto mt-3 max-w-lg text-lg font-semibold" style={{ color: '#2f4536' }}>Three easy ways, all under a minute.</p>
          <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
            {ways.map((w, i) => (
              <div key={w.title} className="zap-reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <FeatureCard n={i + 1} icon={w.icon} tone={(['peach', 'sky', 'rose'] as const)[i]} title={w.title} text={w.text} />
              </div>
            ))}
          </div>
        </div>
        <Wave fill={GREEN} variant="c" />
      </section>

      {/* COMPLETE PACKAGE */}
      <section className="relative overflow-hidden text-white" style={{ background: GREEN }}>
        <Leaf className="zap-bob absolute -left-6 top-10 hidden h-56 w-44 opacity-90 md:block" color="#3f7a45" vein="#1f4a2b" />
        <Leaf className="zap-bob absolute -right-4 top-4 hidden h-52 w-40 rotate-12 opacity-90 md:block" color="#3f7a45" vein="#1f4a2b" />
        <div className="zap-wrap relative z-10 pb-6 pt-2 text-center">
          <h2 className="zap-reveal zap-h text-5xl sm:text-6xl" style={{ color: MINT }}>It&apos;s the complete package!</h2>
          <p className="zap-reveal mx-auto mt-4 max-w-2xl text-lg font-semibold leading-relaxed text-white/85">
            Log meals, understand your numbers, talk to a coach and keep your data private. Here is what you get in one app:
          </p>
          <div className="zap-reveal mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-[#8aa14f] p-2 sm:grid-cols-3 lg:grid-cols-6" style={{ background: '#b5c97a' }}>
            {strip.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-3 rounded-2xl px-3 py-5 text-center text-[#1a3a2a]" style={{ background: '#cfe88a' }}>
                {s.icon}
                <span className="text-sm font-extrabold leading-tight">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <Wave fill={CREAM} variant="a" />
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="relative" style={{ background: CREAM }}>
        <div className="zap-wrap py-10 text-center md:py-14">
          <h2 className="zap-reveal zap-h text-5xl sm:text-6xl" style={{ color: '#e2622d' }}>What makes us different</h2>
          <p className="zap-reveal mx-auto mt-3 max-w-lg text-lg font-bold">AI speed with human accountability.</p>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
            <div className="grid gap-5">
              {diff.slice(0, 3).map((d, i) => <DiffCard key={d.title} d={d} i={i} align="right" />)}
            </div>
            <div className="zap-reveal relative mx-auto flex w-[15rem] justify-center sm:w-[17rem]">
              <div className="absolute left-1/2 top-[8%] h-[88%] w-[130%] -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(circle, #cfe88a 0%, #e2f0b6 60%, rgba(226,240,182,0) 72%)' }} />
              <Sparkle className="absolute -left-4 top-10 h-5 w-5" color="#f6c33b" />
              <Sparkle className="absolute -right-2 bottom-24 h-4 w-4" color="#e2622d" />
              <Avocado className="absolute -left-10 bottom-16 z-20 w-14" style={{ transform: 'rotate(-12deg)' }} />
              <Tomato className="absolute -right-10 top-24 z-20 w-14" style={{ transform: 'rotate(12deg)' }} />
              <img src={insights.src} alt={insights.alt} width={400} height={866} className="relative z-10 w-full drop-shadow-[0_18px_28px_rgba(26,58,42,0.3)]" loading="lazy" />
            </div>
            <div className="grid gap-5">
              {diff.slice(3, 6).map((d, i) => <DiffCard key={d.title} d={d} i={i + 3} align="left" />)}
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section style={{ background: CREAM }}>
        <div className="zap-wrap pb-12 text-center">
          <h2 className="zap-reveal zap-h text-5xl sm:text-6xl" style={{ color: GREEN }}>Outcomes that matter</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {impactStats.map((s, i) => (
              <div key={s.label} className="zap-reveal zap-card-pop rounded-[2rem] p-7 text-left" style={{ background: [GREEN, '#e2622d', '#b5c97a'][i % 3], color: i === 2 ? GREEN : '#fff', transitionDelay: `${i * 90}ms` }}>
                {s.value === '✔' ? <MIcon name="verified" fill="mint" className="h-16 w-16" /> : <p className="zap-h text-6xl">{s.value}</p>}
                <p className="mt-2 text-lg font-extrabold leading-snug">{s.label}</p>
                <p className="mt-2 text-sm font-semibold leading-relaxed opacity-85">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* DOWNLOAD CTA */}
      <section className="px-5 pb-14 pt-2 sm:px-8" style={{ background: CREAM }}>
        <div className="zap-reveal relative mx-auto max-w-[1120px] overflow-hidden rounded-[2.5rem] px-6 py-12 text-center sm:px-12" style={{ background: 'linear-gradient(180deg, #ffe9a8 0%, #ffd27a 100%)', boxShadow: '0 12px 0 rgba(26,58,42,0.12)' }}>
          <Sunburst className="absolute inset-0 h-full w-full" cx={720} cy={700} color="#ffffff" opacity={0.3} />
          <div className="relative z-10 mx-auto grid max-w-3xl items-center gap-6 md:grid-cols-[1fr_auto] md:text-left">
            <div>
              <h2 className="zap-h text-5xl sm:text-6xl" style={{ color: '#e2622d' }}>Ready to start?</h2>
              <p className="mt-3 text-lg font-bold" style={{ color: GREEN }}>
                Available on iPhone and Android. Search &quot;MiraFood Vitaway&quot; in your app store.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                <a href={PRIMARY_APP_URL} target="_blank" rel="noopener noreferrer" className="zap-pill">Get the app</a>
                <AppStoreBadgesLight />
              </div>
              <p className="mt-5 text-sm font-bold" style={{ color: GREEN }}>
                Questions? <Link to="/support" className="underline underline-offset-2">Visit support</Link>
              </p>
            </div>
            <CoachScene className="mx-auto hidden w-56 md:block" />
          </div>
        </div>
      </section>
    </div>
  );
}
