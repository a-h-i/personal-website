export const ALL_SERVICES_ID = 'services';

/** One answer to the finder's second question; `text` completes the label, `clause` completes "For a team …". */
export interface Circumstance {
  id: string;
  label: string;
  text: string;
  clause: string;
}

/** One answer to the finder's third question: the engagement's name, then what gets done and how it ends. */
export interface Engagement {
  id: string;
  label: string;
  line: string;
}

/** One path through the finder: an intent, the question that tailors the offer, and the ways of working it allows. */
export interface Priority {
  id: string;
  label: string;
  line: string;
  anchor: string;
  ask: { question: string; summary: string; mode: 'one' | 'any' };
  symptoms: Circumstance[];
  followUp?: { question: string; options: Engagement[] };
}

const HOW_TO_HELP = 'How can I help?';

const fastDiagnostic: Engagement = {
  id: 'diagnostic',
  label: 'Fast diagnostic',
  line: 'Figure out our core issues and hand over a clear roadmap',
};

const retainer: Engagement = {
  id: 'retainer',
  label: 'Embedded / ongoing retainer',
  line: 'Act as our fractional platform team',
};

const outgrowingPrototype: Circumstance = {
  id: 'prototype',
  label: 'Outgrowing a prototype',
  text: 'A no-code or AI-built version proved the idea, now it needs real engineering',
  clause: 'that has outgrown its prototype',
};

const infrastructureBehind: Circumstance = {
  id: 'platform',
  label: 'App solid, infrastructure not so much',
  text: 'We need a production-ready platform with modern best practices',
  clause: 'whose app is ahead of its infrastructure',
};

// Three broad intents; the question after each one tailors the offer.
export const PRIORITIES: Priority[] = [
  {
    id: 'build',
    label: 'Build something new',
    line: 'Go from idea to production',
    anchor: 'build',
    ask: {
      question: 'What matters most for this launch?',
      summary: 'What matters most',
      mode: 'one',
    },
    symptoms: [
      {
        id: 'fast',
        label: 'Launch fast',
        text: 'A working v1 in front of users in weeks, to validate our design',
        clause: 'that needs a working v1 in front of users in weeks',
      },
      {
        id: 'scale',
        label: 'Built to scale from day one',
        text: 'We expect heavy traffic from day zero, or enterprise customers and tight SLAs',
        clause:
          'that expects heavy traffic or enterprise customers from day one',
      },
      {
        id: 'integrate',
        label: 'Integrate with an existing app or ecosystem',
        text: 'A new service or AI-powered features, as part of an existing platform',
        clause: 'adding a new service or AI features to an existing platform',
      },
      outgrowingPrototype,
    ],
    followUp: {
      question: HOW_TO_HELP,
      options: [
        {
          id: 'lead',
          label: 'Fractional lead',
          line: 'Guide our team with blueprints and reviews while we build',
        },
        {
          id: 'build',
          label: 'Done-for-you build',
          line: 'Build and hand over a production-ready app',
        },
        {
          id: 'team',
          label: 'Bootstrap engineering team',
          line: 'Build the product and a team that can grow it',
        },
      ],
    },
  },
  {
    id: 'fix',
    label: 'Fix and stabilise what we have',
    line: 'Stop outages, clean up pipelines and pass security reviews',
    anchor: 'fix',
    ask: {
      question: 'What is driving this right now?',
      summary: 'What is driving it',
      mode: 'any',
    },
    symptoms: [
      {
        id: 'outages',
        label: 'Frequent outages',
        text: 'Something breaks every week and we spend hours debugging in production',
        clause: 'with something breaking every week',
      },
      {
        id: 'incident',
        label: 'Post-incident wake-up call',
        text: 'We recently had an outage that we need to make sure never happens again',
        clause: 'that just had an outage it can’t afford to repeat',
      },
      {
        id: 'spikes',
        label: 'Slow under traffic spikes',
        text: 'Pages lag, requests time out or queues back up during peak hours or events',
        clause: 'that slows down under traffic spikes',
      },
      {
        id: 'visibility',
        label: 'Zero visibility',
        text: 'Customers report bugs and outages that we have no context to analyse',
        clause: 'with no view into its own production',
      },
      infrastructureBehind,
      {
        id: 'security',
        label: 'Security questions',
        text: 'A customer or an investor is asking things we can’t answer in writing',
        clause: 'with security questions it can’t yet answer',
      },
    ],
    followUp: {
      question: HOW_TO_HELP,
      options: [
        fastDiagnostic,
        {
          id: 'fix',
          label: 'Hands-on fix',
          line: 'Fix the critical issue now, then hand over a roadmap for mitigation',
        },
        {
          id: 'infrastructure',
          label: 'Bootstrap infrastructure',
          line: 'Set up modern platform management and teach us how to use it',
        },
        retainer,
      ],
    },
  },
  {
    id: 'costs',
    label: 'Cut costs',
    line: 'Reduce cloud and AI spend',
    anchor: 'costs',
    ask: {
      question: 'Where is the money going?',
      summary: 'Where the money goes',
      mode: 'any',
    },
    symptoms: [
      {
        id: 'cloud',
        label: 'Cloud bills',
        text: 'Growing faster than our revenue',
        clause: 'whose cloud bill grows faster than its revenue',
      },
      {
        id: 'ai',
        label: 'AI tokens',
        text: 'The model bill has become a real line item',
        clause: 'whose model bill has become a real line item',
      },
      {
        id: 'unit',
        label: 'Unit economics don’t make sense',
        text: 'Rapid growth would bankrupt us',
        clause: 'whose costs grow faster than its customers',
      },
      {
        id: 'vendors',
        label: 'Services and vendor lock-in',
        text: 'The enterprise plans are adding up',
        clause: 'paying for more vendors than it could leave',
      },
    ],
  },
];

/** The path behind "Not sure, help me decide"; not listed among the priorities. */
export const UNSURE: Priority = {
  id: 'unsure',
  label: 'Not sure, help me decide',
  line: '',
  anchor: ALL_SERVICES_ID,
  ask: {
    question: 'No problem! Which of these describe your team right now?',
    summary: 'Your team right now',
    mode: 'any',
  },
  symptoms: [
    infrastructureBehind,
    outgrowingPrototype,
    {
      id: 'bills',
      label: 'Cloud or AI bills',
      text: 'They feel higher than they should be',
      clause: 'whose cloud or AI bills feel too high',
    },
    {
      id: 'guidance',
      label: 'We lack senior engineering guidance',
      text: 'We have expertise gaps and don’t know which questions to ask',
      clause: 'missing senior engineering guidance',
    },
  ],
  followUp: {
    question: HOW_TO_HELP,
    options: [
      fastDiagnostic,
      {
        id: 'lead',
        label: 'Fractional lead',
        line: 'Guide our team with blueprints and reviews',
      },
      retainer,
    ],
  },
};

export const PATHS: Priority[] = [...PRIORITIES, UNSURE];

// The cases further down the page still link by their own ids.
const aliases: Record<string, string> = {
  'paying-too-much': 'costs',
  'growing-up': 'fix',
  'staying-up': 'fix',
  'owning-it': 'fix',
  'proving-it': 'fix',
};

export function getPriority(
  id: string | null | undefined,
): Priority | undefined {
  const wanted = (id && aliases[id]) || id;
  return PATHS.find((item) => item.id === wanted);
}
