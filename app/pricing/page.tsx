import type { Metadata } from 'next';
import Link from 'next/link';
import { FOUNDING_OFFER } from '@/lib/services';
import { packsJsonLd } from '@/lib/structuredData';
import { inlineLink } from '@/ui/actions';
import JsonLd from '@/ui/JsonLd';
import PriceGraph from '@/ui/pricing/PriceGraph';
import ContactActions from '@/ui/services/ContactActions';
import { FoundingNote } from '@/ui/services/Offer';
import SplitSection, { Split } from '@/ui/services/SplitSection';

const title = 'Prices · Ahmed H. Ismail';
const description =
  'Published prices for consulting from a senior full-stack and platform engineer. A free first call, fixed-price reviews, projects with a stated range and monthly work, with what usually follows each.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pricing' },
  openGraph: { type: 'website', url: '/pricing', title, description },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={packsJsonLd()} />
      <div className='space-y-16 lg:space-y-24'>
        <div>
          <Split
            aside={
              <h1 className='text-heading text-3xl font-bold tracking-tight sm:text-4xl'>
                Prices
              </h1>
            }
          >
            <div className='text-ink space-y-4 text-lg leading-relaxed'>
              <p>
                Every service with its price, from a free call to ongoing work.
                Start at any row. Nothing on a line commits you to the next.
              </p>
              <p>
                What each one delivers is on{' '}
                <Link href='/services#services' className={inlineLink}>
                  the services page
                </Link>
                , and{' '}
                <Link href='/services#find' className={inlineLink}>
                  a few questions
                </Link>{' '}
                fit one to your situation.
              </p>
            </div>
          </Split>

          <div className='mt-10'>
            <PriceGraph />
            <FoundingNote className='mt-5' />
          </div>
        </div>

        <SplitSection title='How pricing works'>
          <ul className='text-ink list-disc space-y-2 pl-5 leading-relaxed'>
            <li>
              A fixed price is fixed. A range becomes one figure in writing
              before any work starts. Where you land depends on how much is in
              scope and on your constraints, and each service’s entry shows what
              moves it.
            </li>
            <li>
              Projects are paid half up front and half on delivery. Monthly work
              is invoiced by the month.
            </li>
            <li>
              The founding price is {FOUNDING_OFFER.percentOff}% off the list
              price, for the first {FOUNDING_OFFER.places} clients.
            </li>
            <li>Prices exclude VAT.</li>
          </ul>
        </SplitSection>

        <SplitSection title='Start a conversation'>
          <ContactActions />
        </SplitSection>
      </div>
    </>
  );
}
