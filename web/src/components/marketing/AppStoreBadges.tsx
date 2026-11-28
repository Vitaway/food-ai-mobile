import { cn } from '@/lib/utils';

type AppStoreBadgesProps = {
  className?: string;
};

/**
 * Real App Store listing, including the numeric id (https://apps.apple.com/app/mirafood/id123456789).
 * Set VITE_APP_STORE_URL once the iOS app is live; until then the App Store badge is hidden.
 */
const configuredAppStoreUrl = (import.meta.env.VITE_APP_STORE_URL as string | undefined)?.trim();
export const APP_STORE_URL: string | null =
  configuredAppStoreUrl && /^https:\/\/apps\.apple\.com\/.+\/id\d+/.test(configuredAppStoreUrl)
    ? configuredAppStoreUrl
    : null;
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.vitaway.foodai';
/** Target for generic "Get the app" buttons: App Store when live, otherwise Google Play. */
export const PRIMARY_APP_URL: string = APP_STORE_URL ?? PLAY_STORE_URL;

/** Matches Inzu marketing site; official badge SVGs with subtle ring hover. */
export function AppStoreBadges({ className = '' }: AppStoreBadgesProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3 sm:gap-4', className)}>
      {APP_STORE_URL ? (
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-[4px] ring-1 ring-white/20 transition-all hover:opacity-95 hover:ring-white/35">
          <img
            src="/appstore.svg"
            alt="Download on the App Store"
            className="h-11 w-auto opacity-95 sm:h-12"
            width={180}
            height={60}
          />
        </a>
      ) : null}
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-[4px] ring-1 ring-white/20 transition-all hover:opacity-95 hover:ring-white/35">
        <img
          src="/googleplay.svg"
          alt="Get it on Google Play"
          className="h-11 w-auto opacity-95 sm:h-12"
          width={203}
          height={60}
        />
      </a>
    </div>
  );
}

/** Light-background variant (mint marketing surfaces) */
export function AppStoreBadgesLight({ className = '' }: AppStoreBadgesProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3 sm:gap-4', className)}>
      {APP_STORE_URL ? (
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-[4px] ring-1 ring-mira-line transition-all hover:opacity-95 hover:ring-mira-green/30">
          <img
            src="/appstore.svg"
            alt="Download on the App Store"
            className="h-11 w-auto sm:h-12"
            width={180}
            height={60}
          />
        </a>
      ) : null}
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-[4px] ring-1 ring-mira-line transition-all hover:opacity-95 hover:ring-mira-green/30">
        <img
          src="/googleplay.svg"
          alt="Get it on Google Play"
          className="h-11 w-auto sm:h-12"
          width={203}
          height={60}
        />
      </a>
    </div>
  );
}
