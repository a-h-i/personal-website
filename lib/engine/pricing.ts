import { bookingUrl } from '@/lib/booking';
import { slug } from '@/lib/engine/packs';
import { Price, resultFor } from '@/lib/engine/result';
import { getPriority } from '@/lib/priorities';

export const RAILS = ['fix', 'build', 'costs'] as const;
export type Rail = (typeof RAILS)[number];

export const RAIL_LABELS: Record<Rail, string> = {
  fix: 'Fix',
  build: 'Build',
  costs: 'Costs',
};

export const TIERS = {
  free: 'Start here',
  fixed: 'Fixed price',
  project: 'Projects',
  monthly: 'By the month',
} as const;
export type Tier = keyof typeof TIERS;

/** What a rail does in one row of the graph: which ways its line runs from the row's point, and the point itself. */
export interface Cell {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  node?: 'solid' | 'hollow';
}

export interface PriceRow {
  id: string;
  name: string;
  line: string;
  duration: string;
  // Absent for the free call.
  price?: Price;
  // The service's entry on the site; for the free call, its booking page.
  href: string;
  // The rows that usually follow, by id.
  next: string[];
  cells: Cell[];
}

export type GraphRow =
  { kind: 'tier'; tier: Tier; cells: Cell[] } | ({ kind: 'step' } & PriceRow);

interface Step {
  tier: Tier;
  rail: Rail;
  feel?: string[];
  then?: string;
  // Read in the finder; the others have an entry in the services list.
  inFinder?: boolean;
  line?: string;
  next: string[];
}

const STEPS: Step[] = [
  {
    tier: 'fixed',
    rail: 'fix',
    then: 'diagnostic',
    next: ['reliability-sprint'],
  },
  {
    tier: 'fixed',
    rail: 'build',
    inFinder: true,
    line: 'A week to settle what v1 is, what it leaves out and what building it costs.',
    next: ['v1-build'],
  },
  {
    tier: 'fixed',
    rail: 'costs',
    feel: ['unit'],
    inFinder: true,
    next: ['finops-sprint'],
  },
  {
    tier: 'project',
    rail: 'fix',
    then: 'fix',
    next: ['platform-foundation'],
  },
  { tier: 'project', rail: 'costs', next: ['platform-foundation'] },
  {
    tier: 'project',
    rail: 'fix',
    then: 'infrastructure',
    next: ['platform-care'],
  },
  {
    tier: 'project',
    rail: 'build',
    then: 'build',
    next: ['platform-care', 'engineering-lead'],
  },
  {
    tier: 'project',
    rail: 'build',
    then: 'team',
    next: ['engineering-lead'],
  },
  { tier: 'monthly', rail: 'fix', then: 'retainer', next: [] },
  { tier: 'monthly', rail: 'build', then: 'lead', next: [] },
];

const CALL_ID = 'intro-call';

function priced({ rail, feel = [], then, inFinder, line, next }: Step) {
  const result = resultFor(getPriority(rail)!, feel, then);
  const id = slug(result.bundle);
  const query = [
    `case=${rail}`,
    feel.length > 0 && `feel=${feel.join(',')}`,
    then && `then=${then}`,
  ]
    .filter(Boolean)
    .join('&');
  return {
    id,
    name: result.bundle,
    line: line ?? result.promise,
    duration: result.duration,
    price: result.price,
    href: inFinder ? `/services?${query}#find` : `/services#${id}`,
    next,
  };
}

const empty = (): Cell => ({
  up: false,
  down: false,
  left: false,
  right: false,
});

/** The price list as a graph: every step in order of commitment, with each intent's rail drawn through the rows it reaches. */
export function priceGraph(): GraphRow[] {
  const rows: (
    | { kind: 'tier'; tier: Tier }
    | ({ kind: 'step'; rail?: Rail; tier?: Tier } & Omit<PriceRow, 'cells'>)
  )[] = [
    { kind: 'tier', tier: 'free' },
    {
      kind: 'step',
      id: CALL_ID,
      name: 'Intro call',
      line: 'Tell me what you run and what you need. I tell you where I would start, or that you don’t need me.',
      duration: '20 minutes',
      href: bookingUrl('intro'),
      next: [],
    },
  ];
  const callIndex = rows.length - 1;
  for (const tier of ['fixed', 'project', 'monthly'] as const) {
    rows.push({ kind: 'tier', tier });
    for (const step of STEPS.filter((candidate) => candidate.tier === tier)) {
      rows.push({ kind: 'step', rail: step.rail, tier, ...priced(step) });
    }
  }

  const indexOf = (id: string) =>
    rows.findIndex((row) => row.kind === 'step' && row.id === id);
  const railAt = (index: number) => {
    const row = rows[index];
    return row.kind === 'step' ? row.rail : undefined;
  };
  // A step followed by one on another rail joins that rail at the later row.
  const joins = rows.flatMap((row, index) =>
    row.kind === 'step' && row.rail
      ? row.next
          .map(indexOf)
          .filter((target) => railAt(target) !== row.rail)
          .map((target) => ({
            from: RAILS.indexOf(railAt(index)!),
            to: RAILS.indexOf(railAt(target)!),
            row: target,
          }))
      : [],
  );
  const ends = RAILS.map((rail, railIndex) =>
    Math.max(
      ...rows.map((_, index) => (railAt(index) === rail ? index : 0)),
      ...joins
        .filter((join) => join.from === railIndex)
        .map((join) => join.row),
    ),
  );

  return rows.map((row, index) => {
    const cells = RAILS.map((rail, railIndex): Cell => {
      const cell = empty();
      if (index < callIndex) {
        return cell;
      }
      if (index === callIndex) {
        return {
          up: false,
          down: true,
          left: railIndex > 0,
          right: railIndex < RAILS.length - 1,
          node: 'solid',
        };
      }
      cell.up = index <= ends[railIndex];
      cell.down = index < ends[railIndex];
      if (railAt(index) === rail) {
        cell.node =
          row.kind === 'step' && row.tier === 'monthly' ? 'hollow' : 'solid';
      }
      for (const join of joins.filter((candidate) => candidate.row === index)) {
        const [low, high] = [join.from, join.to].sort();
        cell.left ||= railIndex > low && railIndex <= high;
        cell.right ||= railIndex >= low && railIndex < high;
      }
      return cell;
    });
    if (row.kind === 'tier') {
      return { ...row, cells };
    }
    const { rail: _rail, tier: _tier, ...step } = row;
    return { ...step, cells };
  });
}

/** The name of a row, for the rows that point at it. */
export function nameOf(graph: GraphRow[], id: string): string {
  const row = graph.find(
    (candidate) => candidate.kind === 'step' && candidate.id === id,
  );
  return row?.kind === 'step' ? row.name : id;
}
