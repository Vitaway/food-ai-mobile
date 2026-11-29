import { useState } from 'react';
import { cn } from '@/lib/utils';

type QAItem = { q: string; a: string };

type AudienceQASectionProps = {
  title?: string;
  items: readonly QAItem[];
};

const ACCENTS = ['#cfe88a', '#ffb98a', '#9fd3f5', '#ffc4b3'];

export function AudienceQASection({ title = 'Common questions', items }: AudienceQASectionProps) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-12">
      <h2 className="text-center">{title}</h2>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="rounded-[1.5rem] bg-white shadow-[0_6px_0_rgba(26,58,42,0.1)]" style={{ borderLeft: `8px solid ${ACCENTS[i % 4]}` }}>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={isOpen}>
                <span className="text-base font-extrabold sm:text-lg" style={{ color: '#1a3a2a' }}>{item.q}</span>
                <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e2622d] text-xl font-extrabold text-white transition-transform', isOpen && 'rotate-45')} aria-hidden>+</span>
              </button>
              {isOpen ? <p className="px-5 pb-5 text-sm font-semibold leading-relaxed text-[#2f4536]">{item.a}</p> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
