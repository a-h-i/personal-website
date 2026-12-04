import { COMPANY } from '@/lib/company';
import { LANES } from '@/lib/engine/packs';
import { CONTACT_EMAIL } from '@/lib/services';
import { Post } from '@/lib/writing';

const currency = 'EUR';
const NAME = 'Ahmed H. Ismail';
const PROFILES = [
  'https://github.com/a-h-i',
  'https://www.linkedin.com/in/ah450/',
  'https://stackoverflow.com/users/1345339/a-h',
  'https://medium.com/@ahm3d.hisham',
];

function personId(host: string) {
  return `${host}/#person`;
}

function service(name: string, description: string) {
  return { '@type': 'Service', name, description };
}

function business(host: string, offers: object[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${host}/services#business`,
    name: 'Ahmed H. Ismail',
    legalName: COMPANY.name,
    url: `${host}/services`,
    email: CONTACT_EMAIL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto',
      addressCountry: 'PT',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Consulting services',
      itemListElement: offers,
    },
  };
}

/** The business and its standard bundles, at list price, as schema.org JSON-LD. */
export function packsJsonLd() {
  const host = process.env.NEXT_PUBLIC_HOST!;
  return business(
    host,
    LANES.flatMap((lane) => lane.packs).map(({ id, result }) => {
      const { low, high, monthly, open } = result.price;
      const ranged = high !== undefined || open;
      return {
        '@type': 'Offer',
        url: `${host}/services#${id}`,
        priceSpecification: {
          '@type': monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
          ...(ranged ? { minPrice: low, maxPrice: high } : { price: low }),
          priceCurrency: currency,
          ...(monthly && { unitCode: 'MON' }),
        },
        itemOffered: service(result.name, result.promise),
      };
    }),
  );
}

/** The home page as a profile of its author, as schema.org JSON-LD. */
export function profileJsonLd() {
  const host = process.env.NEXT_PUBLIC_HOST!;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: host,
    mainEntity: {
      '@type': 'Person',
      '@id': personId(host),
      name: NAME,
      url: host,
      image: `${host}/me_wide.jpg`,
      jobTitle: 'Senior Full-Stack & Platform Engineer',
      description:
        'Senior full-stack and platform engineer in Porto. Real-time and AI-powered web products, high-throughput services, and the platforms underneath them.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Porto',
        addressCountry: 'PT',
      },
      sameAs: PROFILES,
    },
  };
}

/** One post as a schema.org BlogPosting, written and published by the site's author. */
export function postJsonLd(post: Post) {
  const host = process.env.NEXT_PUBLIC_HOST!;
  const url = `${host}/writing/${post.slug}`;
  const author = {
    '@type': 'Person',
    '@id': personId(host),
    name: NAME,
    url: host,
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: post.summary,
    image: `${url}/opengraph-image`,
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    inLanguage: 'en',
    timeRequired: `PT${post.minutes}M`,
    author,
    publisher: author,
    ...(post.series && {
      isPartOf: { '@type': 'CreativeWorkSeries', name: post.series.name },
      position: post.series.part,
    }),
  };
}
