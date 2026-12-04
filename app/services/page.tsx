import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { clsx } from 'clsx';
import { CalendarClock } from 'lucide-react';
import { bookingUrl } from '@/lib/booking';
import { LANES } from '@/lib/engine/packs';
import { ALL_SERVICES_ID } from '@/lib/priorities';
import { packsJsonLd } from '@/lib/structuredData';
import { inlineLink, primaryAction } from '@/ui/actions';
import JsonLd from '@/ui/JsonLd';
import CaseFinder from '@/ui/services/CaseFinder';
import CaseFinderStatic from '@/ui/services/CaseFinderStatic';
import ContactActions from '@/ui/services/ContactActions';
import ServiceLane from '@/ui/services/ServiceLane';
import SplitSection, { Split } from '@/ui/services/SplitSection';

const title = 'Work with me · Ahmed H. Ismail';
const description =
  'Consulting from a senior full-stack and platform engineer. I build new products, stabilise the ones in production and cut what they cost to run. Answer a few questions for a statement of work with its deliverables, timeline and price.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: { type: 'website', url: '/services', title, description },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={packsJsonLd()} />
      <div className='space-y-16 lg:space-y-24'>
        <div>
          <Split
            aside={
              <>
                <h1 className='text-heading text-3xl font-bold tracking-tight sm:text-4xl'>
                  Work with me
                </h1>
                <a
                  href={bookingUrl('intro')}
                  target='_blank'
                  rel='noopener'
                  className={clsx(primaryAction, 'mt-6')}
                >
                  <CalendarClock aria-hidden className='size-[1.125rem]' />
                  Book a 20-minute intro call
                  <span className='sr-only'> (opens in a new tab)</span>
                </a>
              </>
            }
          >
            <div className='text-ink space-y-4 text-lg leading-relaxed'>
              <p>
                I am a senior full-stack and platform engineer with eleven years
                in production. I build new products, stabilise the ones that are
                struggling, and cut what they cost to run.
              </p>
              <p>
                Answer a few short questions and you get a statement of work
                fitted to your situation, with what I deliver, how long it takes
                and what it costs. Or go straight to{' '}
                <a href={`#${ALL_SERVICES_ID}`} className={inlineLink}>
                  the services
                </a>
                .
              </p>
            </div>
          </Split>

          <div className='mt-10'>
            <Suspense fallback={<CaseFinderStatic />}>
              <CaseFinder />
            </Suspense>
          </div>
        </div>

        <div
          id={ALL_SERVICES_ID}
          className='scroll-mt-24 space-y-16 lg:space-y-24'
        >
          {LANES.map((lane) => (
            <ServiceLane key={lane.path.id} lane={lane} />
          ))}
        </div>

        <SplitSection title='How it works'>
          <ol className='text-ink list-decimal space-y-2 pl-5 leading-relaxed'>
            <li>
              Book a 20-minute call, or write to me with what you run and what
              worries you. I reply within two working days.
            </li>
            <li>
              You get a scope and a price in writing before any work starts, as
              a one- or two-page agreement in plain language.
            </li>
            <li>
              Half up front, half on delivery. Monthly work is invoiced by the
              month.
            </li>
            <li>
              A review or a report is never the end of it unless you want it to
              be: I can carry out the plan it contains, quoted the same way.
            </li>
          </ol>
          <p className='text-ink mt-5 leading-relaxed'>
            Engagements run through{' '}
            <Link href='/company' className={inlineLink}>
              my company in Porto
            </Link>
            , for clients in the EU and the US. Every price is on{' '}
            <Link href='/pricing' className={inlineLink}>
              one page
            </Link>
            .
          </p>
        </SplitSection>

        <SplitSection title='Start a conversation'>
          <ContactActions />
          <p className='text-ink mt-5 leading-relaxed'>
            Longer engagements, such as contract work or technical leadership a
            day or two a week, start the same way.
          </p>
        </SplitSection>
      </div>
    </>
  );
}
