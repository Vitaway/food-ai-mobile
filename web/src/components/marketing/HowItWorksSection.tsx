import { Icons } from '@/components/zap/Art';
import { FeatureCard } from '@/components/zap/Cards';
import { homeSteps } from '@/constants/marketingContent';

export function HowItWorksSection() {
  const icons = [Icons.camera, Icons.spark, Icons.check, Icons.chart];
  const tones = ['lime', 'peach', 'sky', 'rose'] as const;
  return (
    <section className="py-12">
      <h2 className="text-center">How it works</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-lg font-bold opacity-85">From snap to coach-verified nutrition in four steps.</p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {homeSteps.map((item, index) => (
          <FeatureCard key={item.step} n={index + 1} icon={icons[index % 4]} tone={tones[index % 4]} title={item.title} text={item.desc} />
        ))}
      </div>
    </section>
  );
}
