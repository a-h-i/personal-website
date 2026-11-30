export const CONTACT_EMAIL = 'contact@ahm3dhisham.com';
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=Work%20with%20me`;

export const AUTARK8S_REPO_URL = 'https://github.com/a-h-i/autark8s';

export const PRICES = {
  assessment: 900,
  review: 2500,
  reviewAndPlan: 4000,
  questionnaire: 2000,
  recoveryPlan: 2000,
  isolationReview: 1500,
};

export const CARE_TIERS = [
  {
    name: 'Watch',
    monthly: 600,
    startingPrice: false,
    includes:
      'Monitoring and alerts that reach me, monthly updates, and a monthly health note.',
    response: 'Next working day',
  },
  {
    name: 'Care',
    monthly: 1200,
    startingPrice: false,
    includes:
      'Watch, plus four hours of changes a month and a restore exercise every quarter.',
    response: 'Same day, 08:00–22:00 on working days',
  },
  {
    name: 'Critical',
    monthly: 2500,
    startingPrice: true,
    includes:
      'Care, with priority. Scoped to your platform, and subject to availability.',
    response: 'Within an hour, 08:00–23:00 every day',
  },
];

export const FOUNDING_OFFER = { percentOff: 40, clients: 'three' };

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
  title: string;
  postLine: string;
}

export const services: Service[] = [
  {
    slug: 'own-your-stack',
    title: 'Own your stack',
    postLine: `the same work, done for your infrastructure. It starts with a ${formatEur(PRICES.assessment)} assessment.`,
  },
  {
    slug: 'data-sovereignty',
    title: 'Data sovereignty',
    postLine:
      'the same control over where data lives and who can reach it, for your company.',
  },
  {
    slug: 'readiness-review',
    title: 'Production readiness review',
    postLine: `the same care, applied to your product. From ${formatEur(PRICES.review)}.`,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
