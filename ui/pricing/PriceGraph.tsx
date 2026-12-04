import Link from 'next/link';
import { clsx } from 'clsx';
import { ArrowUpRight } from 'lucide-react';
import {
  Cell,
  GraphRow,
  nameOf,
  priceGraph,
  RAIL_LABELS,
  RAILS,
  TIERS,
} from '@/lib/engine/pricing';
import { FoundingBadge, Offer, PriceLine, Timeline } from '@/ui/services/Offer';

const rail = 'relative w-5 shrink-0 sm:w-12';
const stroke = 'bg-accent-soft/50 absolute';
const kicker = 'text-muted text-sm font-semibold tracking-widest uppercase';
const either = new Intl.ListFormat('en-GB', { type: 'disjunction' });
const nameLink =
  'decoration-accent/50 hover:text-accent-hover underline underline-offset-4 hover:decoration-current';

function Point({ hollow = false }: { hollow?: boolean }) {
  return (
    <span
      className={clsx(
        'size-2.5 shrink-0 rounded-full',
        hollow ? 'bg-page border-accent border' : 'bg-accent',
      )}
    />
  );
}

/** One rail's stretch of a row; its point sits level with the row's first line of text. */
function RailCell({ cell }: { cell: Cell }) {
  return (
    <span className={rail}>
      {cell.up && (
        <span
          className={clsx(stroke, 'top-0 left-1/2 h-7 w-px -translate-x-1/2')}
        />
      )}
      {cell.down && (
        <span
          className={clsx(
            stroke,
            'top-7 bottom-0 left-1/2 w-px -translate-x-1/2',
          )}
        />
      )}
      {cell.left && (
        <span className={clsx(stroke, 'top-7 right-1/2 left-0 h-px')} />
      )}
      {cell.right && (
        <span className={clsx(stroke, 'top-7 right-0 left-1/2 h-px')} />
      )}
      {cell.node && (
        <span className='absolute top-7 left-1/2 flex -translate-x-1/2 -translate-y-1/2'>
          <Point hollow={cell.node === 'hollow'} />
        </span>
      )}
    </span>
  );
}

/** The graph's gutter for one row; the rails are named above the first step, where there is room. */
function Rails({ cells, named }: { cells: Cell[]; named: boolean }) {
  return (
    <span aria-hidden className='flex'>
      {cells.map((cell, index) =>
        named ? (
          <span
            key={RAILS[index]}
            className={clsx(
              rail,
              'text-muted self-end pb-1 text-center text-[0.6875rem] font-semibold tracking-wider uppercase max-sm:invisible',
            )}
          >
            {RAIL_LABELS[RAILS[index]]}
          </span>
        ) : (
          <RailCell key={RAILS[index]} cell={cell} />
        ),
      )}
    </span>
  );
}

function Step({
  row,
  graph,
}: {
  row: Extract<GraphRow, { kind: 'step' }>;
  graph: GraphRow[];
}) {
  return (
    <div className='border-line grid gap-x-6 gap-y-1 border-t py-4 lg:grid-cols-[minmax(0,1fr)_11.5rem_15rem] lg:items-baseline'>
      <div>
        <h3 className='text-heading font-semibold'>
          {row.price ? (
            <Link href={row.href} className={nameLink}>
              {row.name}
            </Link>
          ) : (
            <a
              href={row.href}
              target='_blank'
              rel='noopener'
              className={clsx(nameLink, 'inline-flex items-center gap-1')}
            >
              {row.name}
              <ArrowUpRight aria-hidden className='text-accent-soft size-4' />
              <span className='sr-only'> (book it, opens in a new tab)</span>
            </a>
          )}
        </h3>
        <p className='text-ink mt-1 text-sm leading-relaxed'>{row.line}</p>
        {row.next.length > 0 && (
          <p className='text-muted mt-1 text-sm'>
            Often followed by{' '}
            {either
              .formatToParts(row.next.map((id) => nameOf(graph, id)))
              .map((part, index) =>
                part.type === 'element' ? (
                  <a
                    key={index}
                    href={`#${row.next[Math.floor(index / 2)]}`}
                    className='text-ink hover:text-heading underline decoration-dotted underline-offset-4'
                  >
                    {part.value}
                  </a>
                ) : (
                  part.value
                ),
              )}
            .
          </p>
        )}
      </div>
      <Timeline text={row.duration} />
      <p className='lg:text-right'>
        {row.price ? (
          <PriceLine
            price={row.price}
            compact
            className='lg:flex-col lg:items-end'
          />
        ) : (
          <span className='text-heading font-semibold'>Free</span>
        )}
      </p>
    </div>
  );
}

/** Every service with its price as a graph: rows in order of commitment, one rail per intent, joined where one leads into another. */
export default function PriceGraph() {
  const graph = priceGraph();
  return (
    <Offer>
      <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-6'>
        <p className={kicker}>From a first call to ongoing work</p>
        <FoundingBadge />
      </div>
      <ul className='px-6 pb-2'>
        {graph.map((row) => (
          <li
            key={row.kind === 'tier' ? row.tier : row.id}
            id={row.kind === 'step' ? row.id : undefined}
            className='grid scroll-mt-24 grid-cols-[auto_minmax(0,1fr)] gap-x-4 sm:gap-x-6'
          >
            <Rails
              cells={row.cells}
              named={row.kind === 'tier' && row.tier === 'free'}
            />
            {row.kind === 'tier' ? (
              <h2 className='text-accent pt-6 pb-2 text-sm font-semibold tracking-widest uppercase'>
                {TIERS[row.tier]}
              </h2>
            ) : (
              <Step row={row} graph={graph} />
            )}
          </li>
        ))}
      </ul>
      <footer className='text-ink flex flex-wrap gap-x-8 gap-y-2 p-6 text-sm'>
        <p className='flex items-center gap-2.5'>
          <Point /> A step with an end. Start at any one.
        </p>
        <p className='flex items-center gap-2.5'>
          <Point hollow /> Ongoing, by the month, and only if you want it.
        </p>
        <p className='flex items-center gap-2.5'>
          <span aria-hidden className='bg-accent-soft/50 h-px w-5 shrink-0' />
          What usually follows. Nothing on a line is required.
        </p>
        <p className='sm:hidden'>
          The lines from left to right are{' '}
          {Object.values(RAIL_LABELS).join(', ')}.
        </p>
      </footer>
    </Offer>
  );
}
