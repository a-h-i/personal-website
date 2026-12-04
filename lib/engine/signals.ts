import { Depth } from '@/lib/engine/items';

/** Selects items by tag (an id, a lane, a cluster, a kind, "summary" or "detail") and changes whether or how strongly they compete. */
export type Action =
  | { op: 'enable' | 'disable'; tag: string }
  | { op: 'raise' | 'lower'; tag: string; by: number };

export type RungKey =
  | 'costSprint'
  | 'costReview'
  | 'build'
  | 'team'
  | 'lead'
  | 'review'
  | 'fixSprint'
  | 'foundation'
  | 'care'
  | 'careSmallest';

/** The rung offered after the first paid one. */
export interface Later {
  name: string;
  note: string;
  rung: RungKey;
  optional: boolean;
}

/** How the result is shaped and presented, as the signals leave it. */
export interface Frame {
  form: 'bundle' | 'ladder';
  depth: Depth;
  rung: RungKey;
  // The clusters or item ids the name may come from.
  naming: string[];
  opening?: string;
  closing?: string;
  trust: boolean;
  urgent: boolean;
  // The call is the headline and the bundle is only the likely next step.
  conversation: boolean;
  // Steps up the price range, on top of the breadth of the bundle.
  shift: number;
  later?: Later;
  promise: string;
  team: string;
}

export interface Signal {
  id: string;
  actions?: Action[];
  frame?: Partial<Frame>;
}

export interface Answers {
  path: string;
  feel: string[];
  then?: string;
}

const RAISE = 20;

const enable = (tag: string): Action => ({ op: 'enable', tag });
const disable = (tag: string): Action => ({ op: 'disable', tag });
const raise = (tag: string, by = RAISE): Action => ({ op: 'raise', tag, by });
const lower = (tag: string, by: number): Action => ({ op: 'lower', tag, by });

const LATER = {
  security: {
    name: 'Security Sprint',
    note: 'The answers and the fixes from the review, done for you.',
    rung: 'fixSprint',
  },
  sprint: {
    name: 'Reliability Sprint',
    note: 'The fixes from the roadmap, done with your team or for it.',
    rung: 'fixSprint',
  },
  foundation: {
    name: 'Platform Foundation',
    note: 'The platform declared in Git, and your team taught to run it.',
    rung: 'foundation',
  },
  care: {
    name: 'Platform Care',
    note: 'I stay on as your platform team, month to month.',
    rung: 'care',
  },
  build: {
    name: 'Prototype-to-Production Build',
    note: 'The product rebuilt for production and handed over.',
    rung: 'build',
  },
  costs: {
    name: 'FinOps Sprint',
    note: 'The savings found, implemented in order of payback.',
    rung: 'costSprint',
  },
  lead: {
    name: 'Engineering Lead',
    note: 'I stay on as a fractional lead, month to month.',
    rung: 'lead',
  },
} satisfies Record<string, Omit<Later, 'optional'>>;

function later(kind: keyof typeof LATER, optional = true): Later {
  return { ...LATER[kind], optional };
}

const COST_CLUSTERS: Record<string, string> = {
  cloud: 'cloud',
  ai: 'ai',
  unit: 'architecture',
  vendors: 'vendors',
};

function costSignals({ feel }: Answers): Signal[] {
  const signals: Signal[] = [
    {
      id: 'costs: bill problems, money is tight, a running system',
      actions: [enable('cost'), disable('summary')],
      frame: {
        form: 'bundle',
        depth: 'sprint',
        rung: 'costSprint',
        opening: 'cost-map',
        closing: 'cost-report',
        team: 'that wants its spend under control',
        promise:
          'I find where the money goes, fix what pays back first, and leave your team able to keep it that way.',
      },
    },
  ];
  const clusters = feel.map((id) => COST_CLUSTERS[id]).filter(Boolean);
  if (clusters.length === 0) {
    signals.push({
      id: 'costs: nothing named, so visibility and the quick wins',
      actions: [
        'cloud-autoscale',
        'cloud-idle',
        'cloud-storage',
        'vendor-merge',
      ].map((id) => raise(id, 10)),
    });
    return signals;
  }
  signals.push({
    id: 'costs: the ticked clusters only',
    actions: [
      ...Object.values(COST_CLUSTERS).map(disable),
      ...clusters.flatMap((cluster) => [enable(cluster), raise(cluster)]),
    ],
    frame: { naming: clusters },
  });
  if (feel.includes('unit')) {
    signals.push({
      id: 'costs: unit economics leads, with an audience beyond the team',
      actions: [raise('architecture', 6)],
      frame: { closing: 'cost-brief' },
    });
  }
  if (feel.includes('vendors')) {
    signals.push({
      id: 'costs: lock-in, so portability is shown',
      actions: [raise('trust-portable')],
      frame: { trust: true },
    });
  }
  if (clusters.length >= 3) {
    signals.push({
      id: 'costs: three or more, one line per cluster',
      actions: [disable('detail')],
      frame: {
        promise:
          'I work through every line of spend, in order of what pays back first.',
      },
    });
  } else {
    signals.push({
      id: 'costs: a few, in detail',
      actions: [disable('summary')],
    });
  }
  if (clusters.length === 1 && feel.includes('unit')) {
    signals.push({
      id: 'costs: unit economics alone is a redesign plan',
      frame: {
        depth: 'review',
        rung: 'costReview',
        promise:
          'I measure what each customer costs you and plan the redesign of the parts that scale badly.',
      },
    });
  }
  return signals;
}

const NOBODY_RUNS_IT = ['fast', 'prototype', undefined];

function buildSignals({ feel, then }: Answers): Signal[] {
  const [choice] = feel;
  const signals: Signal[] = [
    {
      id: 'build: a clock, a budget in mind, trust to earn',
      actions: [enable('build'), disable('lead-gap'), raise('build-v1', 40)],
      frame: {
        form: 'bundle',
        depth: 'build',
        rung: 'build',
        opening: 'build-scope',
        closing: 'hand-runbooks',
        naming: ['product'],
        trust: true,
        team: 'with something new to build',
        promise: 'I build it, ship it to production and hand it over.',
      },
    },
  ];
  if (choice === 'scale') {
    signals.push({
      id: 'build: sized to agreed targets, capacity that follows load',
      actions: [disable('integrate'), disable('prototype'), raise('scale')],
      frame: { opening: 'scale-targets', naming: ['scale'], shift: 2 },
    });
  } else if (choice === 'integrate') {
    signals.push({
      id: 'build: inside an existing system and team',
      actions: [
        disable('scale'),
        disable('prototype'),
        disable('build-cicd'),
        disable('build-iac'),
        raise('integrate'),
      ],
      frame: { opening: 'int-assess', naming: ['integrate'], shift: 1 },
    });
  } else if (choice === 'prototype') {
    signals.push({
      id: 'build: proven demand, something to assess, code to own',
      actions: [
        disable('scale'),
        disable('integrate'),
        raise('prototype'),
        raise('trust-repo', 10),
      ],
      frame: { opening: 'proto-review', naming: ['prototype'], shift: 1 },
    });
  } else {
    signals.push({
      id: 'build: the lean shape',
      actions: [disable('scale'), disable('integrate'), disable('prototype')],
    });
  }

  if (then === 'lead') {
    signals.push({
      id: 'build: they lack know-how',
      frame: {
        depth: 'lead',
        rung: 'lead',
        closing: undefined,
        naming: ['advisory'],
        promise:
          'Your team builds and I guide the decisions that are expensive to get wrong.',
      },
    });
  } else if (then === 'team') {
    signals.push({
      id: 'build: they lack a team',
      actions: [
        raise('lead-hiring', choice === 'integrate' ? 30 : RAISE),
        raise('team-standards', choice === 'integrate' ? 30 : RAISE),
        ...(choice === 'integrate' ? [lower('product', 6)] : []),
      ],
      frame: {
        depth: 'team',
        rung: 'team',
        shift: 0,
        naming: [...(signals.at(-1)?.frame?.naming ?? ['product']), 'advisory'],
        promise:
          'I build the product and help you hire and set up the team that takes it on.',
      },
    });
  } else if (then === 'build') {
    if (NOBODY_RUNS_IT.includes(choice)) {
      signals.push({
        id: 'build: nobody runs it afterwards yet',
        actions: [raise('hand-care', 16), raise('build-iac', 3)],
      });
    } else if (choice === 'scale') {
      signals.push({
        id: 'build: someone has to operate it under load',
        actions: [raise('scale-obs', 4)],
        frame: { closing: 'hand-oncall' },
      });
    } else {
      signals.push({
        id: 'build: handed over to the team that exists',
        actions: [raise('int-pipeline', 5)],
      });
    }
  } else {
    signals.push({
      id: 'build: the way of working is ours to recommend',
      frame: { depth: 'review', rung: 'review', conversation: true },
    });
  }
  return signals;
}

const FIX_CLUSTERS: Record<string, string> = {
  outages: 'stability',
  incident: 'recovery',
  spikes: 'capacity',
  visibility: 'observability',
  platform: 'platform',
  security: 'security',
};
const CALM = ['platform', 'security'];

function fixSignals({ feel, then }: Answers): Signal[] {
  const ticked = (...ids: string[]) => ids.some((id) => feel.includes(id));
  const clusters = feel.map((id) => FIX_CLUSTERS[id]).filter(Boolean);
  const pressing = ticked('outages', 'spikes');
  const calm = feel.length > 0 && feel.every((id) => CALM.includes(id));
  const pastIncident = ticked('incident') && !pressing;
  const only = (id: string) => feel.length === 1 && feel[0] === id;

  const signals: Signal[] = [
    {
      id: 'fix: a running system, an unplanned cost, an outsider in production',
      actions: [
        enable('fix'),
        disable('summary'),
        raise('observability', 2),
        raise('platform', 1),
      ],
      frame: {
        form: 'ladder',
        depth: 'review',
        rung: 'review',
        opening: 'fix-review',
        closing: 'fix-roadmap',
        trust: true,
        team: 'that needs what it runs to hold',
        promise:
          'In about a week you know where you stand and what to do first, in writing.',
      },
    },
  ];
  if (clusters.length > 0) {
    signals.push({
      id: 'fix: the ticked clusters only',
      actions: [
        ...Object.values(FIX_CLUSTERS).map(disable),
        ...clusters.flatMap((cluster) => [enable(cluster), raise(cluster)]),
        raise('observability', 5),
      ],
      frame: { naming: clusters, urgent: pressing },
    });
  }
  if (ticked('incident')) {
    signals.push({
      id: 'fix: someone wants a written account',
      actions: [raise('trust-blameless', 5), raise('trust-written', 4)],
    });
  }
  if (ticked('security')) {
    signals.push({
      id: 'fix: an outside reader and a deadline',
      actions: [raise('trust-written', 6)],
    });
  }

  const reviewOpening = only('platform')
    ? 'fix-assess'
    : only('security')
      ? 'sec-answers'
      : only('incident')
        ? 'fix-postmortem'
        : 'fix-review';
  const reviewActions = only('platform') ? [disable('plat-find')] : [];

  if (then === 'fix') {
    const outLoud = !calm && !pastIncident;
    signals.push({
      id: 'fix: no capacity now',
      actions: outLoud ? [raise('trust-start', 10)] : [],
      frame: {
        depth: 'sprint',
        rung: 'fixSprint',
        opening: outLoud
          ? 'fix-triage'
          : pastIncident
            ? 'fix-postmortem'
            : undefined,
        urgent: outLoud,
        later: later(ticked('platform') ? 'care' : 'foundation'),
        promise: calm
          ? 'Nothing is on fire, so I do the work for you and hand it over.'
          : 'I fix what is hurting now, then leave you a roadmap for the rest.',
      },
    });
  } else if (then === 'infrastructure') {
    if (ticked('outages', 'spikes', 'visibility')) {
      signals.push({
        id: 'fix: stabilise first, then the platform',
        actions: [disable('platform')],
        frame: {
          depth: 'sprint',
          rung: 'fixSprint',
          opening: pressing ? 'fix-triage' : undefined,
          naming: clusters.filter((cluster) => cluster !== 'platform'),
          later: later('foundation', false),
          promise:
            'I stabilise what is failing first, then the platform work follows on firm ground.',
        },
      });
    } else {
      signals.push({
        id: 'fix: a planned project by a team that wants to run it',
        actions: [enable('platform'), raise('platform')],
        frame: {
          depth: 'foundation',
          rung: 'foundation',
          opening: undefined,
          closing: 'fix-handover',
          naming: [...new Set([...clusters, 'platform'])],
          later: later('care'),
          promise:
            'I set up the platform from proven parts and teach your team to run it.',
        },
      });
    }
  } else if (then === 'retainer') {
    signals.push({
      id: 'fix: nobody owns the platform',
      actions: [raise('care', 30)],
      frame: {
        depth: 'care',
        rung: 'care',
        opening: 'plat-plan',
        closing: undefined,
        promise:
          'I act as your platform team, month by month, starting with a plan.',
      },
    });
  } else {
    signals.push({
      id:
        then === 'diagnostic'
          ? 'fix: they have the hands and lack the answer'
          : 'fix: the way of working is ours to recommend',
      actions: reviewActions,
      frame: {
        opening: reviewOpening,
        later: later(
          !calm ? 'sprint' : ticked('platform') ? 'foundation' : 'security',
        ),
        conversation: then !== 'diagnostic',
      },
    });
  }

  const depth = signals.at(-1)?.frame?.depth ?? 'review';
  if (depth !== 'care') {
    const broad = clusters.length >= 3 && depth !== 'review';
    signals.push({
      id: broad
        ? 'fix: three or more, one line per cluster'
        : 'fix: a few, in detail',
      actions: [disable(broad ? 'detail' : 'summary')],
    });
  }
  return signals;
}

const UNSURE_FINDS: Record<string, string> = {
  platform: 'fix-assess',
  prototype: 'proto-review',
  bills: 'cost-map',
  guidance: 'lead-gap',
};
const UNSURE_LATER: Record<string, keyof typeof LATER> = {
  platform: 'foundation',
  prototype: 'build',
  bills: 'costs',
  guidance: 'lead',
};

function unsureSignals({ feel, then }: Answers): Signal[] {
  const finds = feel.map((id) => UNSURE_FINDS[id]).filter(Boolean);
  const signals: Signal[] = [
    {
      id: 'not sure: nothing narrowed, judgement wanted, restraint shown',
      actions: [enable('unsure')],
      frame: {
        form: 'ladder',
        depth: 'review',
        rung: 'review',
        trust: true,
        team: 'working out where to start',
        promise:
          'A small, fixed first step. I look at where you stand and tell you what matters, and what does not.',
      },
    },
    {
      id: 'not sure: each tick opens its lane',
      actions: [
        ...finds.flatMap((id) => [enable(id), raise(id)]),
        enable('fix-roadmap'),
      ],
      frame: {
        opening: finds[0],
        closing: 'fix-roadmap',
        naming: finds,
        later: feel.length === 1 ? later(UNSURE_LATER[feel[0]]) : undefined,
      },
    },
  ];
  if (then === 'lead') {
    signals.push({
      id: 'not sure: they want a person, not a report',
      actions: [
        enable('advisory'),
        disable('fix-roadmap'),
        enable('trust-monthly-lead'),
      ],
      frame: {
        depth: 'lead',
        rung: 'lead',
        opening: finds[0] ?? 'lead-gap',
        closing: undefined,
        later: undefined,
        promise:
          'I work with your team as a fractional lead, and month one includes a plan of where you stand.',
      },
    });
  } else if (then === 'retainer' && feel.includes('prototype')) {
    signals.push({
      id: 'not sure: nothing to operate yet, so the review comes first',
      frame: { opening: 'proto-review', later: later('care', false) },
    });
  } else if (then === 'retainer') {
    signals.push({
      id: 'not sure: the largest commitment from the least certain buyer',
      actions: [
        enable('care'),
        enable('plat-plan'),
        raise('care', 30),
        disable('fix-roadmap'),
        enable('trust-monthly'),
      ],
      frame: {
        depth: 'care',
        rung: 'careSmallest',
        opening: 'plat-plan',
        closing: undefined,
        later: undefined,
        promise:
          'I look after the platform month by month, on the smallest tier, and you can stop at the end of any month.',
      },
    });
  } else if (then !== 'diagnostic') {
    signals.push({
      id: 'not sure: the way of working is ours to recommend',
      frame: { conversation: true },
    });
  }
  return signals;
}

const BY_PATH: Record<string, (answers: Answers) => Signal[]> = {
  costs: costSignals,
  build: buildSignals,
  fix: fixSignals,
  unsure: unsureSignals,
};

/** The signals the three answers emit, in the order they apply: step 1, then 2, then 3. */
export function signalsFor(answers: Answers): Signal[] {
  return BY_PATH[answers.path]?.(answers) ?? [];
}
