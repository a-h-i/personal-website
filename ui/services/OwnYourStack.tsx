import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  AUTARK8S_REPO_URL,
  CARE_TIERS,
  CONTACT_HREF,
  formatEur,
  PRICES,
} from '@/lib/services';
import FoundingPrice from '@/ui/services/FoundingPrice';
import PricePill from '@/ui/services/PricePill';
import SplitSection from '@/ui/services/SplitSection';

const fromAssessment = 'Priced from the assessment';

const steps = [
  {
    name: 'Self-serve',
    text: 'autark8s is the open-source template I use to run Kubernetes on rented bare-metal servers. Take it and run it yourself.',
    free: true,
  },
  {
    name: 'Non-critical parts first',
    text: 'Move what can fail without your customers noticing: CI runners, development and preview environments. Low risk, quick to measure, and your team learns the platform before production depends on it.',
  },
  {
    name: 'Tune the cloud you have',
    text: 'Stay where you are and stop paying for your worst day every day: capacity that follows demand, and changes that go out through Git instead of from someone’s laptop.',
  },
  {
    name: 'Full migration, with care afterwards',
    text: 'Production moves to servers you rent directly, defined entirely in Git and rebuilt from code. Planned with you, cut over with a way back, and followed by a care arrangement agreed with you.',
  },
];

export default function OwnYourStack() {
  return (
    <SplitSection
      id='own-your-stack'
      title='Own your stack'
      intro={
        <>
          <p>
            Most small companies rent more cloud than they use, from more
            vendors than they can name, and can’t say what it would take to
            leave. Owning your stack means your platform is described in code
            you can read, runs where it costs you least, and keeps your data
            with you. A lower bill is the usual result. It isn’t the only one.
          </p>
          <p>
            You choose how far to go. Each step stands on its own, and you stop
            where the risk stops making sense for you.
          </p>
        </>
      }
    >
      <div className='rounded-card bg-emerald-900/20 p-5 ring-1 ring-emerald-700/50'>
        <p className='text-accent text-sm font-semibold tracking-widest uppercase'>
          Start here
        </p>
        <div className='mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1'>
          <h3 className='text-heading text-xl font-semibold'>
            Infrastructure and cost assessment
          </h3>
          <span className='text-heading text-xl font-semibold whitespace-nowrap'>
            {formatEur(PRICES.assessment)}
          </span>
        </div>
        <FoundingPrice listPrice={PRICES.assessment} />
        <p className='text-ink mt-3 text-[0.9375rem] leading-relaxed'>
          I read your bills and your setup, and write down what each step below
          would save, what it would cost and what it would risk. The fee is
          credited toward any work that follows.
        </p>
        <a
          href={CONTACT_HREF}
          className='bg-accent text-page hover:bg-accent-soft rounded-inset mt-4 inline-flex min-h-11 items-center px-4 text-sm font-semibold'
        >
          Ask for an assessment
        </a>
      </div>

      <ol className='mt-5 space-y-3'>
        {steps.map((step, index) => (
          <li
            key={step.name}
            className='bg-surface ring-line rounded-card flex gap-4 p-5 ring-1'
          >
            <span className='text-accent text-sm leading-6 font-semibold'>
              {index + 1}
            </span>
            <div className='min-w-0 flex-1'>
              <div className='flex flex-wrap items-center justify-between gap-x-3 gap-y-1'>
                <h3 className='text-heading text-base font-semibold'>
                  {step.name}
                </h3>
                {step.free ? (
                  <PricePill label='Free' />
                ) : (
                  <span className='text-muted text-xs'>{fromAssessment}</span>
                )}
              </div>
              <p className='text-ink mt-2 text-sm leading-relaxed'>
                {step.text}
              </p>
              {step.free && (
                <a
                  href={AUTARK8S_REPO_URL}
                  className='text-accent-soft mt-2 inline-flex items-center gap-2 text-sm hover:text-emerald-200'
                >
                  autark8s on GitHub <ArrowUpRight className='h-4 w-4' />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className='text-ink mt-5 leading-relaxed'>
        <strong className='text-heading font-semibold'>
          No project is priced above six months of the saving the assessment
          finds.
        </strong>{' '}
        If the numbers don’t support a step, I say so and you keep the report.
      </p>

      <p className='text-accent mt-10 text-sm font-semibold tracking-widest uppercase'>
        Care afterwards
      </p>
      <div className='mt-3 grid gap-5 md:grid-cols-3'>
        {CARE_TIERS.map((tier) => (
          <div
            key={tier.name}
            className='bg-surface ring-line rounded-card p-5 ring-1'
          >
            <h3 className='text-heading text-base font-semibold'>
              {tier.name}
            </h3>
            <p className='text-heading mt-2 text-xl font-semibold'>
              {tier.startingPrice && 'From '}
              {formatEur(tier.monthly)}
              <span className='text-muted text-sm font-normal'> a month</span>
            </p>
            <p className='text-ink mt-2 text-sm leading-relaxed'>
              {tier.includes}
            </p>
            <p className='text-muted mt-3 text-xs tracking-widest uppercase'>
              Response
            </p>
            <p className='text-ink mt-1 text-sm'>{tier.response}</p>
          </div>
        ))}
      </div>
      <p className='text-muted mt-3 text-sm leading-relaxed'>
        Per platform, for platforms built from autark8s. Hours are Lisbon time.
        Response times are targets, not a round-the-clock guarantee.
      </p>

      <p className='text-ink mt-7 leading-relaxed'>
        <strong className='text-heading font-semibold'>
          The case study is public.
        </strong>{' '}
        I am writing up a move from a hand-run cloud setup to our own bare
        metal, step by step.{' '}
        <Link
          href='/writing'
          className='text-accent-soft hover:text-emerald-200'
        >
          Read the series
        </Link>
      </p>
    </SplitSection>
  );
}
