import { formatEur, PRICES } from '@/lib/services';
import FoundingPrice from '@/ui/services/FoundingPrice';
import SplitSection from '@/ui/services/SplitSection';

const products = [
  {
    name: 'Answers for a security questionnaire',
    price: PRICES.questionnaire,
    text: 'A customer sent you a security questionnaire, or a tender asks about hosting and recovery. I go through it with you, write the answers your setup supports, and list the gaps with a plan to close them.',
  },
  {
    name: 'Disaster recovery plan',
    price: PRICES.recoveryPlan,
    text: 'How much data you can afford to lose and how long you can be down (your RPO and RTO), a written plan to meet both, and a runbook of exercises. We run the first restore together.',
  },
  {
    name: 'Customer data isolation review',
    price: PRICES.isolationReview,
    text: 'How your customers’ data is kept apart in the database, in the application and in backups, with findings ranked by risk.',
  },
];

const foundations = [
  {
    name: 'EU servers you control',
    text: 'Your platform on servers you rent directly in the EU, defined in Git and rebuilt from code. The steps are under Own your stack.',
  },
  {
    name: 'Open-source tools you host yourself',
    text: 'Error tracking, monitoring, CI, registries, product analytics: standard, reliable open-source tools, hosted by you. Your data stays with you, and the price doesn’t grow with your team.',
  },
  {
    name: 'Observability on open standards',
    text: 'OpenTelemetry and the open-source Grafana stack: one view from the browser to the database, with your telemetry on your own servers.',
  },
];

export default function DataSovereignty() {
  return (
    <SplitSection
      id='data-sovereignty'
      title='Data sovereignty'
      intro={
        <>
          <p>
            Sooner or later a customer, an investor or a regulator asks where
            your data lives, who can reach it, and what happens when something
            fails. For most small companies the honest answer is spread across a
            dozen vendors, and nobody has written it down.
          </p>
          <p>
            I help you get to answers you can put in writing: servers in the EU
            that you control, tools you host yourself, a recovery plan that has
            been tested, and clear separation between your customers’ data.
          </p>
        </>
      }
    >
      <div className='grid gap-5 md:grid-cols-3'>
        {products.map((item) => (
          <div
            key={item.name}
            className='bg-surface ring-line rounded-card p-5 ring-1'
          >
            <h3 className='text-heading text-base font-semibold'>
              {item.name}
            </h3>
            <p className='text-heading mt-2 text-xl font-semibold'>
              {formatEur(item.price)}
            </p>
            <FoundingPrice listPrice={item.price} />
            <p className='text-ink mt-2 text-sm leading-relaxed'>{item.text}</p>
          </div>
        ))}
      </div>

      <div className='rounded-card mt-7 p-5 ring-1 ring-emerald-700/50'>
        <p className='text-accent text-sm font-semibold tracking-widest uppercase'>
          After the report
        </p>
        <p className='text-ink mt-2 text-[0.9375rem] leading-relaxed'>
          Each of these ends with a list of gaps and a plan to close them. I can
          do that work too: move your platform to servers you control, set up
          the backups and the restore exercises, fix the isolation, and replace
          vendors with tools you host. Fixed scope, quoted from the plan.
        </p>
      </div>

      <p className='text-accent mt-10 text-sm font-semibold tracking-widest uppercase'>
        What I build
      </p>
      <div className='mt-3 grid gap-5 md:grid-cols-3'>
        {foundations.map((item) => (
          <div
            key={item.name}
            className='bg-surface ring-line rounded-card p-5 ring-1'
          >
            <h3 className='text-heading text-base font-semibold'>
              {item.name}
            </h3>
            <p className='text-ink mt-2 text-sm leading-relaxed'>{item.text}</p>
          </div>
        ))}
      </div>
      <p className='text-muted mt-3 text-sm leading-relaxed'>
        Scoped and priced after a short call, or from the assessment.
      </p>

      <div className='ring-rule rounded-card mt-7 p-5 ring-1'>
        <p className='text-muted text-sm font-semibold tracking-widest uppercase'>
          What it is not
        </p>
        <p className='text-ink mt-2 text-[0.9375rem] leading-relaxed'>
          I am an engineer, not a lawyer or an auditor, and I don’t certify
          compliance. I have led ISO 27001 work and shipped payment systems
          under central-bank regulation, so I know what the questions are and
          what a good answer looks like.
        </p>
      </div>
    </SplitSection>
  );
}
