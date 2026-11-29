import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type MiraFoodLogoProps = {
  className?: string;
  variant?: 'light' | 'dark';
  to?: string;
  compact?: boolean;
};

export function MiraFoodLogo({
  className,
  variant = 'dark',
  to = '/',
  compact = false,
}: MiraFoodLogoProps) {
  return (
    <Link
      to={to}
      className={cn('flex items-center gap-2.5', compact && 'justify-center', className)}
      aria-label="MiraFood by Vitaway">
      {variant === 'dark' && !compact ? (
        <img src="/mirafood-wordmark.png?v=2" alt="" className="h-9 w-auto shrink-0 object-contain" aria-hidden />
      ) : (
        <>
          <img src="/mirafood-logo.png?v=2" alt="" className="h-9 w-9 shrink-0 rounded-xl object-contain" aria-hidden />
          {compact ? null : <span className="text-lg font-semibold tracking-tight text-white">MiraFood</span>}
        </>
      )}
    </Link>
  );
}
