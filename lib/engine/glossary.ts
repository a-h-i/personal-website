/** A term of the trade and the public page that defines it. */
export interface Term {
  expansion: string;
  href: string;
}

const WIKI = 'https://en.wikipedia.org/wiki';

export const GLOSSARY: Record<string, Term> = {
  RPO: {
    expansion: 'Recovery point objective',
    href: `${WIKI}/Recovery_point_objective`,
  },
  RTO: {
    expansion: 'Recovery time objective',
    href: `${WIKI}/Recovery_time_objective`,
  },
  HA: { expansion: 'High availability', href: `${WIKI}/High_availability` },
  SLO: {
    expansion: 'Service-level objective',
    href: `${WIKI}/Service-level_objective`,
  },
  TCO: {
    expansion: 'Total cost of ownership',
    href: `${WIKI}/Total_cost_of_ownership`,
  },
  IaC: {
    expansion: 'Infrastructure as code',
    href: `${WIKI}/Infrastructure_as_code`,
  },
  FinOps: {
    expansion: 'Cloud financial operations',
    href: 'https://www.finops.org/introduction/what-is-finops/',
  },
  GitOps: {
    expansion: 'Operations driven from a Git repository',
    href: `${WIKI}/GitOps`,
  },
  'CI/CD': {
    expansion: 'Continuous integration and continuous delivery',
    href: `${WIKI}/CI/CD`,
  },
  OSS: {
    expansion: 'Open-source software',
    href: `${WIKI}/Open-source_software`,
  },
  LLM: {
    expansion: 'Large language model',
    href: `${WIKI}/Large_language_model`,
  },
  RCA: {
    expansion: 'Root cause analysis',
    href: `${WIKI}/Root_cause_analysis`,
  },
  PITR: {
    expansion: 'Point-in-time recovery',
    href: `${WIKI}/Point-in-time_recovery`,
  },
  ADR: {
    expansion: 'Architecture decision record',
    href: `${WIKI}/Architectural_decision`,
  },
};

export type Segment = string | { term: string; text: string };

const TERMS =
  /\b(RPO|RTO|HA|SLOs?|TCO|IaC|FinOps|GitOps|CI\/CD|OSS|LLM|RCA|PITR|ADRs?)\b/;

/** Splits each line into text and glossary terms; a term is marked only the first time it appears across the lines. */
export function annotate(lines: string[]): Map<string, Segment[]> {
  const seen = new Set<string>();
  return new Map(
    [...new Set(lines)].map((line) => [
      line,
      line.split(TERMS).map((part, index): Segment => {
        const term = part in GLOSSARY ? part : part.replace(/s$/, '');
        if (index % 2 === 0 || !(term in GLOSSARY) || seen.has(term)) {
          return part;
        }
        seen.add(term);
        return { term, text: part };
      }),
    ]),
  );
}
