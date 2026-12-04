import Link from 'next/link';
import { ArrowUp, ChevronRight } from 'lucide-react';
import { Lane, Pack } from '@/lib/engine/packs';
import {
  Checklist,
  FoundingNote,
  Offer,
  OfferSection,
  PriceLine,
  PriceTerms,
  Timeline,
  TrustList,
} from '@/ui/services/Offer';
import SplitSection from '@/ui/services/SplitSection';

/** One standard bundle: what it is and what it costs at a glance, with the statement of work behind a disclosure. */
function PackEntry({ pack }: { pack: Pack }) {
  const { result } = pack;
  return (
    <Offer id={pack.id} className='scroll-mt-24'>
      <header className='p-6'>
        <div className='flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1'>
          <h3 className='text-heading text-xl font-bold tracking-tight'>
            {result.name}
          </h3>
          <Timeline text={result.duration} />
        </div>
        <p className='text-ink mt-2 leading-relaxed'>{result.promise}</p>
        <p className='mt-3 text-lg'>
          <PriceLine price={result.price} compact />
        </p>
      </header>
      <details className='disclosure group/details'>
        <summary className='text-accent-soft hover:text-accent-hover flex cursor-pointer list-none items-center gap-2 px-6 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden'>
          <ChevronRight
            aria-hidden
            className='size-4 shrink-0 transition-transform group-open/details:rotate-90 motion-reduce:transition-none'
          />
          <span>
            What you get and how it is priced
            <span className='sr-only'>: {result.name}</span>
          </span>
        </summary>
        <div className='divide-line border-line divide-y border-t'>
          <OfferSection title='Deliverables'>
            <Checklist lines={result.deliverables} />
          </OfferSection>
          {result.trust.length > 0 && (
            <OfferSection title='How the risk is handled'>
              <TrustList lines={result.trust} />
            </OfferSection>
          )}
          <OfferSection title='How the price is set'>
            <PriceTerms price={result.price} scenarios={result.scenarios} />
          </OfferSection>
          <p className='px-6 py-4'>
            <Link
              href={`/services${pack.query}&q=2#find`}
              className='text-accent-soft hover:text-accent-hover inline-flex min-h-11 items-center gap-2 text-sm font-semibold'
            >
              <ArrowUp aria-hidden className='size-4' />
              Fit it to your situation
              <span className='sr-only'>: {result.name}</span>
            </Link>
          </p>
        </div>
      </details>
    </Offer>
  );
}

/** One path of the finder as a section of the page: what the client wants, then the standard bundles that serve it. */
export default function ServiceLane({ lane }: { lane: Lane }) {
  const { path, packs } = lane;
  return (
    <SplitSection
      id={path.anchor}
      kicker='Services'
      title={path.label}
      intro={<p>{path.line}.</p>}
    >
      <div className='space-y-5'>
        {packs.map((pack) => (
          <PackEntry key={pack.id} pack={pack} />
        ))}
      </div>
      <FoundingNote className='mt-5' />
    </SplitSection>
  );
}
