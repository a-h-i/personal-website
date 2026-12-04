import { Call } from '@/lib/booking';
import { Depth, Item, ITEMS } from '@/lib/engine/items';
import {
  Action,
  Frame,
  Later,
  RungKey,
  signalsFor,
} from '@/lib/engine/signals';
import { Priority } from '@/lib/priorities';

export interface Price {
  low: number;
  high?: number;
  monthly?: boolean;
  // Only the lower end is shown: "from".
  open?: boolean;
  basis: string;
}

/** A constraint the client may have, the design it leads to, and where that sits in the price range. */
export interface Scenario {
  when: string;
  then: string;
  at?: 'Lower end' | 'Middle' | 'Upper end';
}

/** One step of the ladder form: the call, the first paid step, or what may follow. */
export interface Rung {
  kind: 'call' | 'paid' | 'later';
  title: string;
  note?: string;
  price?: Price;
  timing?: string;
  items: string[];
  optional: boolean;
}

/** The finder's result: a bundle of work items with one price, or a ladder of priced rungs. */
export interface Result {
  form: 'bundle' | 'ladder';
  name: string;
  // The bundle's own name; differs from `name` when the headline is the conversation.
  bundle: string;
  subtext: string;
  // What I do, in one sentence, without the client's situation.
  promise: string;
  deliverables: string[];
  // The delivery interval, worst case; absent for monthly work.
  interval?: [start: string, end: string];
  timeline?: string;
  // How long it takes, worst case, in words.
  duration: string;
  price: Price;
  scenarios: Scenario[];
  rungs: Rung[];
  trust: string[];
  call: Call;
}

interface RungSpec {
  price: Price;
  // Added to both ends of the range for each step of breadth or scope.
  perStep?: number;
  weeks?: number;
  weeksPerStep?: number;
  months?: number;
  timeline?: string;
  title: string;
  scenarios?: Scenario[];
}

// Mock figures, to be replaced at the price review.
const RUNGS: Record<RungKey, RungSpec> = {
  costSprint: {
    title: 'Cost sprint',
    price: {
      low: 2500,
      high: 5000,
      basis: 'Capped at six months of the saving found',
    },
    perStep: 2000,
    weeks: 4,
    scenarios: [
      {
        when: 'Internal tools, no uptime promise, no compliance',
        then: 'Auction servers, a single node and nightly backups. You don’t need a cluster.',
        at: 'Lower end',
      },
      {
        when: 'Customer-facing, and an hour of downtime is survivable',
        then: 'Dedicated servers managed declaratively in Git, with restore drills.',
        at: 'Middle',
      },
      {
        when: 'High availability, compliance and a tight RPO',
        then: 'Clusters across sites, GitOps, full observability, and failover you have seen work.',
        at: 'Upper end',
      },
    ],
  },
  costReview: {
    title: 'Unit economics review',
    price: { low: 3500, basis: 'Fixed price' },
    weeks: 2,
  },
  build: {
    title: 'Build',
    price: {
      low: 18000,
      high: 24000,
      basis: 'Depending on scope, fixed after a one-week scoping',
    },
    perStep: 3000,
    weeks: 6,
    weeksPerStep: 2,
    scenarios: [
      {
        when: 'A v1 to test the idea with real users',
        then: 'One service, one database and managed sign-in, deployed from the first week. No microservices.',
        at: 'Lower end',
      },
      {
        when: 'Payments, several user roles, integrations',
        then: 'The same base, with background jobs, an audit trail and tests around the money.',
        at: 'Middle',
      },
      {
        when: 'Enterprise customers from day one',
        then: 'Tenant isolation, single sign-on, stated SLOs and a load test before launch.',
        at: 'Upper end',
      },
    ],
  },
  team: {
    title: 'Build and team',
    price: {
      low: 30000,
      high: 50000,
      basis: 'Depending on team size and how long I stay',
    },
    months: 6,
    scenarios: [
      {
        when: 'One or two engineers to hire, the product already scoped',
        then: 'I build the base and hand it over area by area as they join.',
        at: 'Lower end',
      },
      {
        when: 'A team of four or five, and nobody senior yet',
        then: 'I lead the first quarter, set the conventions and step back as leads emerge.',
        at: 'Upper end',
      },
    ],
  },
  lead: {
    title: 'Month one: the lead, and a plan of where you stand',
    price: {
      low: 3200,
      monthly: true,
      basis: 'One day a week, more days pro rata',
    },
    timeline: 'Monthly',
    scenarios: [
      {
        when: 'A team that ships but argues about direction',
        then: 'I make the architecture calls with them, and write each one down.',
      },
      {
        when: 'Junior engineers with nobody to review them',
        then: 'Reviews, pairing and a path for each engineer.',
      },
      {
        when: 'A founder who can’t judge the work',
        then: 'A monthly read of where the product stands, in plain words.',
      },
    ],
  },
  review: {
    title: 'Fixed-price review',
    price: { low: 3500, basis: 'Fixed price' },
    weeks: 1,
  },
  fixSprint: {
    title: 'Hands-on fix',
    price: {
      low: 4000,
      high: 6000,
      basis: 'Depending on how deep the root cause sits',
    },
    perStep: 1000,
    weeks: 2,
    weeksPerStep: 1,
  },
  foundation: {
    title: 'Platform setup',
    price: {
      low: 10000,
      high: 13000,
      basis: 'Depending on your RPO and RTO targets',
    },
    perStep: 1000,
    weeks: 5,
  },
  care: {
    title: 'Month one: the retainer and your platform plan',
    price: {
      low: 2500,
      high: 6000,
      monthly: true,
      basis: 'Depending on environments and response times',
    },
    timeline: 'Monthly',
  },
  careSmallest: {
    title: 'Month one: the retainer and your platform plan',
    price: {
      low: 2500,
      monthly: true,
      open: true,
      basis: 'The smallest tier, it grows only if you ask',
    },
    timeline: 'Monthly',
  },
};

const CALLS: Record<Call, { title: string; note: string }> = {
  scoping: {
    title: 'Scoping call',
    note: 'We go through this result and agree on the first step.',
  },
  urgent: {
    title: 'Urgent call',
    note: 'We look at what is failing and decide what to do first.',
  },
  intro: {
    title: 'Intro call',
    note: 'Tell me what you run and what you need.',
  },
};

const CLUSTER_ORDER = [
  'opening',
  'cloud',
  'ai',
  'vendors',
  'architecture',
  'product',
  'scale',
  'integrate',
  'prototype',
  'advisory',
  'observability',
  'stability',
  'recovery',
  'capacity',
  'platform',
  'security',
  'care',
  'closing',
];

const WORDS: Record<string, string> = {
  cloud: 'Cloud Cost',
  ai: 'LLM Cost',
  architecture: 'Unit Economics',
  vendors: 'SaaS Spend',
  product: 'v1',
  scale: 'Scale-Ready',
  integrate: 'Integration',
  prototype: 'Prototype-to-Production',
  advisory: 'Engineering',
  stability: 'Stability',
  recovery: 'Recovery',
  capacity: 'Capacity',
  observability: 'Observability',
  platform: 'Platform',
  security: 'Security',
  'fix-assess': 'Platform',
  'proto-review': 'Prototype-to-Production',
  'cost-map': 'FinOps',
  'lead-gap': 'Engineering',
};

const DEPTH_WORDS: Record<Depth, string> = {
  review: 'Review',
  sprint: 'Sprint',
  build: 'Build',
  team: 'Build',
  foundation: 'Foundation',
  lead: 'Lead',
  care: 'Care',
};

const LANE_WORDS: Record<string, string> = {
  costs: 'FinOps',
  build: 'Product',
  fix: 'Reliability',
  unsure: 'Engineering',
};

const START: Frame = {
  form: 'bundle',
  depth: 'review',
  rung: 'review',
  naming: [],
  trust: false,
  urgent: false,
  conversation: false,
  shift: 0,
  promise: '',
  team: '',
};

const MIDDLE_SLOTS = 4;
const TRUST_LINES = 3;
const BROAD = 3;
// A second pick from one cluster competes at this much less, so a bundle spreads over what was ticked.
const CROWDING = 2;
// At or above this weight an opening or closing item may also be picked for the middle.
const RAISED = 15;
const SITUATIONS_SHOWN = 2;

const and = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const or = new Intl.ListFormat('en-GB', { type: 'disjunction' });

interface Standing {
  on: boolean;
  weight: number;
}

function matches(item: Item, tag: string): boolean {
  if (tag === 'summary') {
    return item.summary === true;
  }
  if (tag === 'detail') {
    return (
      item.kind === 'deliverable' &&
      !item.summary &&
      item.cluster !== 'opening' &&
      item.cluster !== 'closing'
    );
  }
  return [item.id, item.lane, item.cluster, item.kind].includes(tag);
}

function apply(standings: Map<string, Standing>, action: Action) {
  for (const item of ITEMS) {
    if (!matches(item, action.tag)) {
      continue;
    }
    const standing = standings.get(item.id)!;
    if ('by' in action) {
      standing.weight += action.op === 'raise' ? action.by : -action.by;
    } else {
      standing.on = action.op === 'enable';
    }
  }
}

/** The highest-weighted items, each further pick from one cluster competing a little less. */
function pick(
  candidates: Item[],
  weightOf: (item: Item) => number,
  slots: number,
): Item[] {
  const rest = [...candidates];
  const chosen: Item[] = [];
  const taken = new Map<string, number>();
  const standing = (item: Item) =>
    weightOf(item) - CROWDING * (taken.get(item.cluster) ?? 0);
  while (chosen.length < slots && rest.length > 0) {
    rest.sort((a, b) => standing(b) - standing(a));
    const next = rest.shift()!;
    chosen.push(next);
    taken.set(next.cluster, (taken.get(next.cluster) ?? 0) + 1);
  }
  return chosen;
}

function inFlow(items: Item[], weightOf: (item: Item) => number): Item[] {
  return [...items].sort(
    (a, b) =>
      (a.phase ?? 0) - (b.phase ?? 0) ||
      CLUSTER_ORDER.indexOf(a.cluster) - CLUSTER_ORDER.indexOf(b.cluster) ||
      weightOf(b) - weightOf(a),
  );
}

function joined(words: string[]): string {
  const [first, second] = words;
  const shared = first.split(' ').at(-1);
  return first.includes(' ') && second.endsWith(` ${shared}`)
    ? `${first.slice(0, -shared!.length - 1)} and ${second}`
    : `${first} and ${second}`;
}

/** What the bundle is about, then the form it takes. */
function nameOf(pathId: string, frame: Frame, bundle: Item[]): string {
  if (frame.depth === 'lead') {
    return 'Engineering Lead';
  }
  if (frame.depth === 'care') {
    return 'Platform Care';
  }
  const form =
    pathId === 'build' && frame.depth === 'review'
      ? 'Scoping'
      : DEPTH_WORDS[frame.depth];
  const named = (item: Item) =>
    [item.id, item.cluster].find((key) => frame.naming.includes(key));
  const found = [
    ...new Set(bundle.map(named).filter((key) => key !== undefined)),
  ];
  const keys = (found.length > 0 ? found : frame.naming).sort(
    (a, b) => CLUSTER_ORDER.indexOf(a) - CLUSTER_ORDER.indexOf(b),
  );
  const words = [
    ...new Set(
      keys.map((key) =>
        key === 'advisory' && frame.depth === 'team' ? 'Team' : WORDS[key],
      ),
    ),
  ];
  if (words.length === 1) {
    return `${words[0]} ${form}`;
  }
  if (words.length === 2) {
    return `${joined(words)} ${form}`;
  }
  const lane =
    pathId === 'fix' && frame.depth === 'review'
      ? 'Production Readiness'
      : LANE_WORDS[pathId];
  return words.length >= BROAD && frame.depth !== 'review'
    ? `${lane} Programme`
    : `${lane} ${form}`;
}

function priceOf(key: RungKey, steps = 0): Price {
  const { price, perStep = 0 } = RUNGS[key];
  return {
    ...price,
    low: price.low + perStep * steps,
    high: price.high === undefined ? undefined : price.high + perStep * steps,
  };
}

function timingOf(key: RungKey, steps: number, urgent: boolean): string {
  const { weeks, weeksPerStep = 0, months, timeline } = RUNGS[key];
  if (weeks === undefined) {
    return months ? `Worst case ${months} months` : (timeline ?? '');
  }
  if (urgent) {
    return 'Can start this week';
  }
  const worst = weeks + weeksPerStep * steps;
  return worst === 1 ? 'About a week' : `Worst case ${worst} weeks`;
}

function laterRung(later: Later): Rung {
  return {
    kind: 'later',
    title: later.optional
      ? `Then, if you want it: ${later.name}`
      : `Then: ${later.name}`,
    note: later.note,
    price: priceOf(later.rung),
    items: [],
    optional: later.optional,
  };
}

/** Runs the three answers through their signals and assembles what is left into a result. */
export function resultFor(
  path: Priority,
  feel: string[],
  then?: string,
): Result {
  const standings = new Map<string, Standing>(
    ITEMS.map((item) => [item.id, { on: false, weight: item.base ?? 0 }]),
  );
  let frame = START;
  for (const signal of signalsFor({ path: path.id, feel, then })) {
    signal.actions?.forEach((action) => apply(standings, action));
    frame = { ...frame, ...signal.frame };
  }

  const weightOf = (item: Item) => standings.get(item.id)!.weight;
  const atDepth = (item: Item) =>
    !item.depths || item.depths.includes(frame.depth);
  const byId = (id?: string) =>
    ITEMS.find((item) => item.id === id && atDepth(item));
  const opening = byId(frame.opening);
  const closing = byId(frame.closing);
  const pool = ITEMS.filter(
    (item) => standings.get(item.id)!.on && atDepth(item),
  );
  const middle = pick(
    pool.filter(
      (item) =>
        item.kind === 'deliverable' &&
        item !== opening &&
        item !== closing &&
        (!['opening', 'closing'].includes(item.cluster) ||
          weightOf(item) >= RAISED),
    ),
    weightOf,
    MIDDLE_SLOTS + (opening ? 0 : 1),
  );
  const bundle = [
    ...(opening ? [opening] : []),
    ...inFlow(middle, weightOf),
    ...(closing ? [closing] : []),
  ];
  const trust = frame.trust
    ? pool
        .filter((item) => item.kind === 'trust')
        .sort((a, b) => weightOf(b) - weightOf(a))
        .slice(0, TRUST_LINES)
        .map((item) => item.line)
    : [];

  const breadth = new Set(
    bundle
      .filter((item) => frame.naming.includes(item.cluster))
      .map((item) => item.cluster),
  ).size;
  const steps = Math.min(Math.max(breadth, 1), BROAD) - 1 + frame.shift;
  const spec = RUNGS[frame.rung];
  const price = priceOf(frame.rung, steps);
  const bundleName = nameOf(path.id, frame, bundle);
  const deliverables = bundle.map((item) => item.line);

  const clauses = path.symptoms
    .filter((entry) => feel.includes(entry.id))
    .map((entry) => entry.clause);
  const situation =
    clauses.length === 0
      ? frame.team
      : and.format(clauses.slice(0, SITUATIONS_SHOWN)) +
        (clauses.length > SITUATIONS_SHOWN ? ', among other things' : '');

  const call: Call = frame.urgent ? 'urgent' : 'scoping';
  const callRung: Rung = {
    kind: 'call',
    ...CALLS[call],
    items: [],
    optional: false,
  };
  const paidRung: Rung = {
    kind: 'paid',
    title: spec.title,
    price,
    timing: timingOf(frame.rung, steps, frame.urgent),
    items: deliverables,
    optional: false,
  };

  if (frame.conversation) {
    const ways = (path.followUp?.options ?? [])
      .filter((option) => option.id !== 'diagnostic')
      .map((option) => option.label.toLowerCase());
    return {
      form: 'ladder',
      name: 'Start with a conversation',
      bundle: bundleName,
      subtext: `For a team ${situation}. You know the problem. The call is where we choose the way of working that fits it.`,
      promise: frame.promise,
      deliverables: [],
      duration: timingOf(frame.rung, steps, false),
      price,
      scenarios: [],
      rungs: [
        {
          ...callRung,
          note: 'We go through your answers and choose the way of working.',
        },
        {
          ...paidRung,
          title: `Most likely next: ${bundleName}`,
          optional: true,
        },
        {
          kind: 'later',
          title: 'After that',
          note: `${or.format(ways).replace(/^./, (letter) => letter.toUpperCase())}: whichever the first step shows you need.`,
          items: [],
          optional: true,
        },
      ],
      trust,
      call,
    };
  }

  const end = spec.weeks && spec.weeks + (spec.weeksPerStep ?? 0) * steps;
  return {
    form: frame.form,
    name: bundleName,
    bundle: bundleName,
    subtext: `For a team ${situation}. ${frame.promise}`,
    promise: frame.promise,
    deliverables,
    interval: spec.months
      ? ['Month 1', `Month ${spec.months}`]
      : end
        ? ['Week 1', `Week ${end}`]
        : undefined,
    timeline: spec.timeline,
    duration: timingOf(frame.rung, steps, false),
    price,
    scenarios: spec.scenarios ?? [],
    rungs: [
      callRung,
      paidRung,
      ...(frame.later ? [laterRung(frame.later)] : []),
    ],
    trust,
    call,
  };
}
