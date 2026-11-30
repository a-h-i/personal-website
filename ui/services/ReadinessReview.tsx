import { formatEur, PRICES } from '@/lib/services';
import FoundingPrice from '@/ui/services/FoundingPrice';
import SplitSection from '@/ui/services/SplitSection';

const packages = [
  {
    name: 'Review',
    price: PRICES.review,
    text: 'The review, the written report and one call.',
  },
  {
    name: 'Review and plan',
    price: PRICES.reviewAndPlan,
    text: 'The review, plus a prioritised fix plan with estimates and a second call.',
  },
];

export default function ReadinessReview() {
  return (
    <SplitSection
      id='readiness-review'
      title='Production readiness review'
      intro={
        <>
          <p>
            For a product built quickly, often mostly with AI tools, that now
            has users, payments or an investor asking how solid it is. In about
            a week you get a written review with findings ranked by risk, and a
            call to go through them.
          </p>
          <p>
            <strong className='text-heading font-semibold'>
              What I look at:
            </strong>{' '}
            architecture; how data is handled, including isolation between your
            customers; tests; deployment; running cost; what breaks first under
            load; backups, with a recovery drill; security hygiene.
          </p>
        </>
      }
    >
      <div className='grid gap-5 md:grid-cols-2'>
        {packages.map((item) => (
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
          The report is where the work starts. I can fix what it finds, with
          your team or for you, as fixed-scope work quoted from the plan. The
          review fee is credited toward it.
        </p>
      </div>

      <p className='text-ink mt-7 leading-relaxed'>
        The same review can be written for an investor or a buyer looking at a
        company.
      </p>

      <div className='ring-rule rounded-card mt-7 p-5 ring-1'>
        <p className='text-muted text-sm font-semibold tracking-widest uppercase'>
          What it is not
        </p>
        <p className='text-ink mt-2 text-[0.9375rem] leading-relaxed'>
          It is a review, not an audit: not a penetration test, a certification
          or a compliance sign-off. Findings are an experienced engineer’s
          observations and recommendations. If you already have findings from an
          audit or a penetration test, I can help you work through and fix them.
        </p>
      </div>
    </SplitSection>
  );
}
