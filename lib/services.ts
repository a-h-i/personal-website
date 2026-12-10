export const CONTACT_EMAIL = 'contact@ahm3dhisham.com';
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=Work%20with%20me`;

export const AUTARK8S_REPO_URL = 'https://github.com/a-h-i/autark8s';
export const AUTARK8S_SITE_URL = 'https://autark8s.org';

export const FOUNDING_OFFER = { percentOff: 40, places: 3 };

export function foundingPrice(listPrice: number): number {
  return (listPrice * (100 - FOUNDING_OFFER.percentOff)) / 100;
}

export function formatEur(amount: number): string {
  return `EUR ${amount.toLocaleString('en-US')}`;
}

export type ServiceSlug =
  'own-your-stack' | 'data-sovereignty' | 'readiness-review';

export interface Service {
  slug: ServiceSlug;
  // Where on the services page the post points.
  href: string;
  title: string;
  postLine: string;
}

export const services: Service[] = [
  {
    slug: 'own-your-stack',
    href: '/services#platform-foundation',
    title: 'Platform Foundation',
    postLine:
      'the same work, done for your infrastructure and taught to your team.',
  },
  {
    slug: 'data-sovereignty',
    href: '/services?case=fix&feel=security&then=diagnostic#find',
    title: 'Security Review',
    postLine:
      'the same control over where data lives and who can reach it, for your company.',
  },
  {
    slug: 'readiness-review',
    href: '/services#production-readiness-review',
    title: 'Production Readiness Review',
    postLine: 'the same care, applied to your product.',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
