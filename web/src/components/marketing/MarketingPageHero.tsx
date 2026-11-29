import { Cloud, Leaf, Sparkle } from '@/components/zap/Art';
import { CloudBank, Sunburst } from '@/components/zap/Scenes';

type MarketingPageHeroProps = {
  title: string;
  description?: string;
  compact?: boolean;
  backgroundImage?: string;
};

/** Full-bleed illustrated page header (sky, sunburst, cloud bank) shared by every inner page. */
export function MarketingPageHero({ title, description, compact }: MarketingPageHeroProps) {
  return (
    <section
      className="zap-bleed relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #bfe6ff 0%, #d9f0c0 45%, #cfe88a 100%)' }}>
      <Sunburst className="absolute inset-0 h-full w-full" cx={720} cy={520} opacity={0.26} />
      <Cloud className="absolute left-[-20px] top-8 hidden w-44 sm:block" />
      <Cloud className="absolute right-[4%] top-6 hidden w-36 sm:block" />
      <Leaf className="absolute bottom-10 left-[3%] hidden h-28 w-20 sm:block" />
      <Sparkle className="absolute left-[14%] top-[34%] h-4 w-4" />
      <Sparkle className="absolute right-[16%] top-[44%] h-5 w-5" />
      <div className={`zap-wrap relative z-10 text-center ${compact ? 'pb-20 pt-24 sm:pb-24' : 'pb-24 pt-28 sm:pb-28 sm:pt-32'}`}>
        <h1 className="zap-h text-[3rem] text-white sm:text-[4.4rem]" style={{ textShadow: '0 3px 0 #2f7fb0, 0 12px 26px rgba(26,58,42,0.28)' }}>
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-4 max-w-2xl text-base font-bold leading-relaxed sm:text-lg" style={{ color: '#1a3a2a' }}>
            {description}
          </p>
        ) : null}
      </div>
      <CloudBank fill="#f7fbe6" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
