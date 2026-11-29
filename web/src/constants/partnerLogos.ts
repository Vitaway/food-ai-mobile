export type PartnerLogo = {
  name: string;
  src: string;
  href?: string;
  /** Wider logos (e.g. ministry banners) */
  wide?: boolean;
};

/** Brand logos only. Government/partner logos (MoH, RBC, RSSB) are NOT shown until a signed agreement exists. */
export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: 'Vitaway Health',
    src: '/partner-logos/vitaway.png',
    href: 'https://www.vitaway.org',
  },
  {
    name: 'MiraFood',
    src: '/partner-logos/mirafood.png?v=2',
  },
];
