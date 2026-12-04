import { Result, Rung } from '@/lib/engine/result';
import {
  Checklist,
  FoundingBadge,
  FoundingNote,
  Offer,
  OfferSection,
  PriceLine,
  PriceTerms,
  Rungs,
  RungStep,
  Timeline,
  TrustList,
} from '@/ui/services/Offer';

function RungTerms({ rung }: { rung: Rung }) {
  return (
    <>
      {rung.kind === 'call' && (
        <span className='text-heading font-semibold'>Free</span>
      )}
      {rung.price && <PriceLine price={rung.price} compact />}
      {rung.timing && (
        <span className='text-ink whitespace-nowrap'> · {rung.timing}</span>
      )}
    </>
  );
}

/** The finder's result as a small statement of work: a bundle with its price, or a ladder of priced rungs; `action` sits beside the name. */
export default function StatementOfWork({
  result,
  action,
}: {
  result: Result;
  action?: React.ReactNode;
}) {
  const ladder = result.form === 'ladder';
  return (
    <Offer>
      <header className='grid gap-x-8 gap-y-5 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start'>
        <div>
          <p className='text-accent text-sm font-semibold tracking-widest uppercase'>
            Built from your answers
          </p>
          <div className='mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-2'>
            <h2
              tabIndex={-1}
              className='text-heading text-3xl font-bold tracking-tight outline-none'
            >
              {result.name}
            </h2>
            {!ladder && result.timeline && <Timeline text={result.timeline} />}
          </div>
          <p className='text-ink mt-3 leading-relaxed'>{result.subtext}</p>
        </div>
        {action && <div>{action}</div>}
      </header>

      {ladder ? (
        <OfferSection title='Your path' aside={<FoundingBadge />}>
          <Rungs>
            {result.rungs.map((rung) => (
              <RungStep
                key={rung.title}
                title={rung.title}
                note={rung.note}
                optional={rung.optional}
                terms={<RungTerms rung={rung} />}
              >
                {rung.items.length > 0 && <Checklist lines={rung.items} />}
              </RungStep>
            ))}
          </Rungs>
        </OfferSection>
      ) : (
        <OfferSection
          title='Deliverables'
          aside={
            result.interval && (
              <Timeline
                text={result.interval.join(' to ')}
                className='sm:hidden'
              />
            )
          }
        >
          <Checklist lines={result.deliverables} interval={result.interval} />
        </OfferSection>
      )}

      {result.trust.length > 0 && (
        <OfferSection title='How the risk is handled'>
          <TrustList lines={result.trust} />
        </OfferSection>
      )}

      {ladder ? (
        <footer className='p-6'>
          <FoundingNote />
        </footer>
      ) : (
        <OfferSection title='Price' aside={<FoundingBadge />}>
          <p>
            <PriceLine price={result.price} />
          </p>
          <div className='mt-2'>
            <PriceTerms price={result.price} scenarios={result.scenarios} />
          </div>
          <FoundingNote className='mt-4' />
        </OfferSection>
      )}
    </Offer>
  );
}
