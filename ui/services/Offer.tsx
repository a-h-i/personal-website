import { clsx } from 'clsx';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { annotate, GLOSSARY } from '@/lib/engine/glossary';
import { Price, Scenario } from '@/lib/engine/result';
import { formatEur, FOUNDING_OFFER, foundingPrice } from '@/lib/services';

const kicker = 'text-muted text-sm font-semibold tracking-widest uppercase';
const ROUND_TO = 100;

function amount({ low, high, open }: Price, discounted: boolean): string {
  const shown = (value: number) => (discounted ? foundingPrice(value) : value);
  if (open) {
    return `from ${formatEur(shown(low))}`;
  }
  return high === undefined
    ? formatEur(shown(low))
    : `${formatEur(shown(low))} to ${shown(high).toLocaleString('en-US')}`;
}

function unitOf(price: Price): string {
  return price.monthly ? ' a month' : '';
}

/** The founding price a scenario lands on: the range's low end, its midpoint or its high end. */
function landing(at: Scenario['at'], { low, high }: Price): string {
  if (!at || high === undefined) {
    return '';
  }
  const middle =
    Math.round(foundingPrice((low + high) / 2) / ROUND_TO) * ROUND_TO;
  return formatEur(
    {
      'Lower end': foundingPrice(low),
      Middle: middle,
      'Upper end': foundingPrice(high),
    }[at],
  );
}

/** Each line with its glossary terms linked to a public definition, a term only where the set first uses it. */
function glossed(lines: string[]): React.ReactNode[] {
  const notes = annotate(lines);
  return lines.map((line) =>
    (notes.get(line) ?? [line]).map((segment, index) =>
      typeof segment === 'string' ? (
        segment
      ) : (
        <a
          key={index}
          href={GLOSSARY[segment.term].href}
          title={GLOSSARY[segment.term].expansion}
          target='_blank'
          rel='noopener'
          className='decoration-accent-soft/70 hover:text-heading underline decoration-dotted underline-offset-4'
        >
          {segment.text}
          <span className='sr-only'> (definition, opens in a new tab)</span>
        </a>
      ),
    ),
  );
}

/** The frame of an offer: a card whose parts are separated by a rule. */
export function Offer({
  className,
  ...props
}: React.ComponentProps<'article'>) {
  return (
    <article
      className={clsx(
        'rounded-card bg-surface border-line divide-line divide-y border',
        className,
      )}
      {...props}
    />
  );
}

/** A labelled part of an offer; `aside` sits level with the label. */
export function OfferSection({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className='p-6'>
      <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
        <p className={kicker}>{title}</p>
        {aside}
      </div>
      <div className='mt-4'>{children}</div>
    </section>
  );
}

export function Timeline({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <p
      className={clsx(
        'text-heading flex items-center gap-2 text-sm font-semibold',
        className,
      )}
    >
      <Clock aria-hidden className='text-accent-soft h-4 w-4 shrink-0' />
      {text}
    </p>
  );
}

/** A row's stretch of a scale that runs down a column; its row is a `group/row`. */
function ScalePoint({ className }: { className?: string }) {
  return (
    <span aria-hidden className='relative hidden w-2 shrink-0 sm:block'>
      <span className='bg-accent-soft/50 absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 group-first/row:top-1/2 group-last/row:bottom-1/2 group-only/row:hidden' />
      <span
        className={clsx(
          'bg-accent absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full',
          className,
        )}
      />
    </span>
  );
}

function Tick() {
  return (
    <span
      aria-hidden
      className='bg-accent/15 text-accent rounded-inset mt-0.5 flex size-5 shrink-0 items-center justify-center'
    >
      <Check className='size-3.5' />
    </span>
  );
}

/** Deliverables as ticked lines; with an interval, the time they take runs down the left as a scale. */
export function Checklist({
  lines,
  interval,
}: {
  lines: string[];
  interval?: [start: string, end: string];
}) {
  const text = glossed(lines);
  const lastIndex = lines.length - 1;
  return (
    <ul className={clsx(!interval && 'space-y-3')}>
      {lines.map((line, index) => (
        <li
          key={line}
          className={clsx(
            interval &&
              'group/row grid gap-x-6 sm:grid-cols-[7.5rem_minmax(0,1fr)]',
          )}
        >
          {interval && (
            <div className='hidden gap-3 sm:flex'>
              <ScalePoint className='hidden group-first/row:block group-last/row:block' />
              <p className='text-heading self-center text-sm font-semibold whitespace-nowrap'>
                {index === 0 ? interval[0] : index === lastIndex && interval[1]}
              </p>
            </div>
          )}
          <div
            className={clsx(
              'text-ink flex gap-3 leading-snug',
              interval && 'py-1.5',
            )}
          >
            <Tick />
            <span>{text[index]}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The terms that take risk off the client, as plain bullets. */
export function TrustList({ lines }: { lines: string[] }) {
  const text = glossed(lines);
  return (
    <ul className='text-ink space-y-2 text-sm leading-relaxed'>
      {lines.map((line, index) => (
        <li key={line} className='flex gap-3'>
          <span
            aria-hidden
            className='bg-accent-soft mt-2 size-1.5 shrink-0 rounded-full'
          />
          <span>{text[index]}</span>
        </li>
      ))}
    </ul>
  );
}

export function FoundingBadge() {
  return (
    <p className='text-accent-soft bg-accent/15 rounded-inset px-2 py-1 text-sm font-semibold'>
      Founding clients: {FOUNDING_OFFER.percentOff}% off*
    </p>
  );
}

export function FoundingNote({ className }: { className?: string }) {
  return (
    <p className={clsx('text-accent-soft text-sm font-semibold', className)}>
      * Founding price for the first {FOUNDING_OFFER.places} clients only. After
      that, the list price applies.
    </p>
  );
}

/** The founding price with the list price struck through beside it; `compact` sits in a line of text and carries the footnote mark. */
export function PriceLine({
  price,
  compact = false,
  className,
}: {
  price: Price;
  compact?: boolean;
  className?: string;
}) {
  const unit = unitOf(price);
  return (
    <span
      className={clsx(
        'inline-flex flex-wrap items-baseline gap-y-1',
        compact ? 'gap-x-2.5' : 'gap-x-4',
        className,
      )}
    >
      <span
        className={clsx(
          'text-heading',
          compact
            ? 'font-semibold whitespace-nowrap'
            : 'text-2xl font-bold tracking-tight sm:text-3xl',
        )}
      >
        <span className='sr-only'>Founding price </span>
        {amount(price, true)}
        <span
          className={clsx(
            'whitespace-nowrap',
            !compact && 'text-ink text-base font-normal',
          )}
        >
          {unit}
        </span>
        {compact && '*'}
      </span>
      <span className='text-muted text-sm whitespace-nowrap'>
        <span className={clsx(compact && 'sr-only')}>List price </span>
        <s>
          {amount(price, false)}
          {unit}
        </s>
      </span>
    </span>
  );
}

/** What the price rests on, then the client's possible constraints with the design and the price each leads to. */
export function PriceTerms({
  price,
  scenarios,
}: {
  price: Price;
  scenarios: Scenario[];
}) {
  const [basis, ...cells] = glossed([
    price.basis,
    ...scenarios.flatMap(({ when, then }) => [when, then]),
  ]);
  const ranged = price.high !== undefined;
  return (
    <>
      <p className='text-ink text-sm leading-relaxed'>
        {basis}.
        {scenarios.length > 0 &&
          (ranged
            ? ' Where you land depends on your constraints:'
            : ' The price is the same. What changes with your constraints is where the work goes:')}
      </p>
      {scenarios.length > 0 && (
        <ul className='mt-4'>
          {scenarios.map((scenario, index) => {
            const lands = landing(scenario.at, price);
            return (
              <li
                key={scenario.when}
                className={clsx(
                  'group/row grid gap-x-6',
                  lands && [
                    'not-first:border-line not-first:border-t sm:not-first:border-t-0',
                    price.monthly
                      ? 'sm:grid-cols-[11rem_minmax(0,1fr)]'
                      : 'sm:grid-cols-[8rem_minmax(0,1fr)]',
                  ],
                )}
              >
                {lands && (
                  <div className='flex gap-3'>
                    <ScalePoint />
                    <p className='text-heading pt-4 font-semibold whitespace-nowrap sm:self-center sm:pt-0'>
                      {lands}
                      <span className='text-ink text-sm font-normal'>
                        {unitOf(price)}
                      </span>
                    </p>
                  </div>
                )}
                <div
                  className={clsx(
                    'border-line grid content-start gap-x-6 gap-y-1 pb-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
                    lands
                      ? 'pt-1 sm:pt-4 sm:group-not-first/row:border-t'
                      : 'pt-4 group-not-first/row:border-t',
                  )}
                >
                  <p className='text-heading leading-snug font-semibold'>
                    {cells[index * 2]}
                  </p>
                  <p className='text-ink flex gap-2.5 text-sm leading-relaxed'>
                    <ArrowRight
                      aria-hidden
                      className='text-accent-soft mt-1 h-4 w-4 shrink-0'
                    />
                    <span>{cells[index * 2 + 1]}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

/** A path of steps down a rail. */
export function Rungs({ children }: { children: React.ReactNode }) {
  return <ol>{children}</ol>;
}

/** One step of a path: a point on the rail, hollow when optional, then its title, its terms and what it holds. */
export function RungStep({
  title,
  terms,
  note,
  optional = false,
  children,
}: {
  title: string;
  terms?: React.ReactNode;
  note?: string;
  optional?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <li className='group/rung grid grid-cols-[0.5rem_minmax(0,1fr)] gap-x-4'>
      <span aria-hidden className='relative'>
        <span className='bg-accent-soft/50 absolute top-2 bottom-0 left-1/2 w-px -translate-x-1/2 group-last/rung:hidden' />
        <span
          className={clsx(
            'absolute top-2 left-1/2 size-2 -translate-x-1/2 rounded-full',
            optional ? 'bg-surface border-accent border' : 'bg-accent',
          )}
        />
      </span>
      <div className='pb-6 group-last/rung:pb-0'>
        <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
          <h3
            className={clsx(
              'font-semibold',
              optional ? 'text-ink' : 'text-heading',
            )}
          >
            {title}
          </h3>
          {terms && <p className='text-sm'>{terms}</p>}
        </div>
        {note && (
          <p className='text-ink mt-1 text-sm leading-relaxed'>{note}</p>
        )}
        {children && <div className='mt-3'>{children}</div>}
      </div>
    </li>
  );
}
