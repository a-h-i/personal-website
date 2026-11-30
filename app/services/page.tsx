import type { Metadata } from 'next';
import { ArrowDown, Mail } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_HREF, FOUNDING_OFFER } from '@/lib/services';
import DataSovereignty from '@/ui/services/DataSovereignty';
import OwnYourStack from '@/ui/services/OwnYourStack';
import ReadinessReview from '@/ui/services/ReadinessReview';
import SplitSection from '@/ui/services/SplitSection';

const title = 'Work with me · Ahmed H. Ismail';
const description =
  'Fixed-scope consulting from a senior full-stack and platform engineer: own your infrastructure, know where your data lives, and get a product ready for real users. Entry prices published.';

const moments = [
  {
    quote: 'Our cloud bill is growing faster than our revenue.',
    label: 'Own your stack',
    href: '#own-your-stack',
  },
  {
    quote:
      'A customer asked where our data lives, and what happens if we go down.',
    label: 'Data sovereignty',
    href: '#data-sovereignty',
  },
  {
    quote: 'We are about to face real users, payments or an investor.',
    label: 'Production readiness review',
    href: '#readiness-review',
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: { type: 'website', url: '/services', title, description },
};

export default function ServicesPage() {
  return (
    <div className='space-y-16 lg:space-y-24'>
      <section>
        <div className='max-w-3xl'>
          <h1 className='text-heading text-3xl font-bold tracking-tight sm:text-4xl'>
            Work with me
          </h1>
          <p className='text-ink mt-6 text-lg leading-relaxed'>
            I help small product companies run their software on infrastructure
            they understand, own and can afford. People usually write to me at
            one of three moments.
          </p>
        </div>

        <div className='mt-8 grid gap-5 lg:grid-cols-3'>
          {moments.map((moment) => (
            <a
              key={moment.href}
              href={moment.href}
              className='group bg-surface ring-line rounded-card flex flex-col p-5 ring-1 transition hover:ring-white/20'
            >
              <p className='text-heading text-lg leading-snug font-semibold'>
                “{moment.quote}”
              </p>
              <p className='text-accent-soft mt-auto inline-flex items-center gap-2 pt-4 text-sm group-hover:text-emerald-200'>
                {moment.label} <ArrowDown className='h-4 w-4' />
              </p>
            </a>
          ))}
        </div>

        <div className='mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-16'>
          <p className='text-ink max-w-2xl leading-relaxed'>
            I am a senior full-stack and platform engineer with eleven years in
            production. Everything below is work I have done in production,
            offered as fixed-scope engagements through my company in Porto, to
            clients in the EU and the US.
          </p>
          <div className='rounded-card p-5 ring-1 ring-emerald-700/50'>
            <p className='text-accent text-sm font-semibold tracking-widest uppercase'>
              Founding clients
            </p>
            <p className='text-ink mt-2 text-sm leading-relaxed'>
              The first {FOUNDING_OFFER.clients} engagements are{' '}
              <strong className='text-heading font-semibold'>
                {FOUNDING_OFFER.percentOff}% off
              </strong>{' '}
              the fixed prices below. In return I ask for a case study and a
              short quote once the work is done.
            </p>
          </div>
        </div>
      </section>

      <OwnYourStack />
      <DataSovereignty />
      <ReadinessReview />

      <SplitSection title='How it works'>
        <ol className='text-ink list-decimal space-y-2 pl-5 leading-relaxed'>
          <li>
            Write to me with what you run and what worries you. I reply within
            two working days.
          </li>
          <li>
            A short call, then a fixed scope and a fixed price in writing: a
            one- or two-page agreement in plain language.
          </li>
          <li>Half up front, half on delivery.</li>
          <li>
            A review or a report is never the end of it unless you want it to
            be: I can carry out the plan it contains, quoted the same way.
          </li>
        </ol>
        <p className='mt-5 text-sm'>Prices exclude VAT.</p>
      </SplitSection>

      <SplitSection title='Start a conversation'>
        <a
          href={CONTACT_HREF}
          className='bg-accent text-page hover:bg-accent-soft inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 font-semibold'
        >
          <Mail aria-hidden className='h-[1.125rem] w-[1.125rem]' />
          {CONTACT_EMAIL}
        </a>
        <p className='text-ink mt-5 leading-relaxed'>
          Longer engagements, such as contract work or technical leadership a
          day or two a week, start the same way.
        </p>
      </SplitSection>
    </div>
  );
}
