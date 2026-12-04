import { COMPANY } from '@/lib/company';
import { LANES } from '@/lib/engine/packs';
import { CONTACT_EMAIL } from '@/lib/services';

const currency = 'EUR';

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
