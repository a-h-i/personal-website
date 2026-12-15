import { inlineLink } from '@/ui/actions';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_HREF } from '@/lib/resume';
import { AUTARK8S_SITE_URL } from '@/lib/services';
import TechTag from '@/ui/TechTag';

interface WorkStory {
  title: string;
  where: string;
  paragraphs: string[];
  links?: { label: string; href: string }[];
  tags: string[];
}

const stories: WorkStory[] = [
  {
    title: 'Off the cloud, onto our own servers',
    where: 'Apadua · 2026',
    paragraphs: [
      'When I joined, our infrastructure was described in code and still deployed by hand, from the laptops of the few people who held production credentials. Nothing was broken, which is exactly why nobody had touched it.',
      'I wrote the platform that moved us off Azure and onto bare metal we rent ourselves. That was three Kubernetes clusters on five servers in the first month, all of it defined in Git, with every change passing 24 static checks and about 570 tests before it reaches a server. Hosting costs are down by over 80% on the environments we have moved so far. I am writing up how we got there, and the platform is open source as autark8s.',
    ],
    links: [
      { label: 'Read the series', href: '/writing' },
      { label: 'autark8s.org', href: AUTARK8S_SITE_URL },
    ],
    tags: ['Kubernetes', 'Talos Linux', 'FluxCD', 'OpenTofu', 'Ansible'],
  },
  {
    title: 'Our AI, on infrastructure we control',
    where: 'Apadua · 2026',
    paragraphs: [
      'I moved our AI features onto a Dify instance we host ourselves, and built the knowledge-base platform around it, with product and staffing data as datasets, file ingestion, vendor search and streaming chat. It came with dashboards to watch it and network policies to fence it in, so the data our AI reads stays where the rest of our data lives.',
    ],
    tags: ['Dify', 'FastAPI', 'pgvector', 'Kubernetes'],
  },
  {
    title: 'Two companies, one tender, and fields the other must never see',
    where: 'Apadua · 2026',
    paragraphs: [
      'I designed, led and built the staffing part of our product, where a client tenders positions and vendors answer live with candidates. The feature was the easy half. The hard half was the boundary, because both sides look at the same tender while each holds commercial details the other must never see.',
      'It started as one client’s request, before we had any designs, and it went live four weeks later, inside their renewal window. I shipped it in ten small slices, with the sync between tenants built so that hidden fields never cross. Small slices meant every step got a real review and nothing large landed at once.',
    ],
    tags: ['Django', 'Celery', 'Next.js'],
  },
  {
    title: 'Agents that act as the user, never as themselves',
    where: 'Apadua · 2026',
    paragraphs: [
      'I gave AI agents access to our product by building an MCP server from the commands and queries the product already had. Every tool call runs with the real user’s permissions, so an agent can never see or do more than the person it works for, and each workflow only gets the tools it needs. That also cut the tokens our workflows use by 40 to 65%.',
      'I build the same way. A feature starts as a written spec and a record of decisions, coding agents implement it one slice at a time, and review agents check each change against the spec before a person reads it. The staffing work above shipped like that.',
    ],
    tags: ['MCP', 'AI agents', 'Access control'],
  },
  {
    title: 'An engineering department, started from nothing',
    where: 'Refound · 2025',
    paragraphs: [
      'I came in on a fixed-term contract to start engineering for an AI coaching product built on cooperating LangGraph agents with MCP and custom tools. There was no engineering when I arrived, only the founder’s vision. I found out what he could spend and by when, and turned that into a roadmap we could deliver.',
      'I hired five engineers, each to fill a gap, set their pay, and led the team and the architecture along with the pipeline and testing standards it runs on. We piloted early with groups of the founder’s existing clients, and four months later a paid beta with payments and per-seat pricing served about 5,000 paying users. A contract ends, so the goal was a team that keeps going without me.',
    ],
    tags: ['LangGraph', 'MCP', 'Next.js', 'Python', 'Playwright'],
  },
  {
    title: 'Millions of events a minute, each handled once',
    where: 'Tari Labs · 2022 to 2025',
    paragraphs: [
      'As technical lead I owned the architecture of the data platform the company’s products were built on, a multi-terabyte ledger of financial activity across several blockchains, and led the four engineers who built it. Wallet balances and transfers were tracked live, and they had to stay correct even when a chain was re-ordered.',
      'Its heart was a real-time layer on Redis Streams that scaled to millions of events a minute, with every task executed exactly once. Around it sat NestJS services with PostgreSQL as the source of truth, Kafka for batch analysis, purpose-built Elasticsearch indexes for ranked queries, TimescaleDB for time series, and a Kubernetes cluster I ran through GitOps. We held test coverage at 97%, which is how I slept.',
    ],
    tags: ['NestJS', 'Redis Streams', 'Kafka', 'Elasticsearch', 'TimescaleDB'],
  },
  {
    title: 'Payments, where a lost task is someone’s money',
    where: 'Paymob · 2016',
    paragraphs: [
      'Early in my career I built backend services for card payments and mobile wallets, under Central Bank of Egypt regulation. It is where I learned that “it usually works” is not a standard.',
      'I was part of the team that built the card vault behind saved cards and recurring payments. Card data stays encrypted inside the vault, every other service holds only tokens, and it passed our PCI DSS audit.',
      'I also built the background processing so that every payment task ran exactly once, and a failed one was set aside for inspection and replay instead of being silently dropped or processed twice. I have built that way ever since.',
    ],
    tags: ['Python', 'Celery', 'RabbitMQ', 'PCI DSS', 'Fintech'],
  },
];

function StoryLink({ label, href }: { label: string; href: string }) {
  const className =
    'text-accent-soft inline-flex items-center gap-2 text-sm hover:text-accent-hover';
  const content = (
    <>
      {label} <ArrowUpRight className='h-4 w-4' />
    </>
  );
  return href.startsWith('/') ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

export default function Work() {
  return (
    <section id='work' className='scroll-mt-24'>
      <h2 className='text-accent text-sm font-semibold tracking-widest uppercase'>
        Selected work
      </h2>
      <p className='text-ink mt-6 leading-relaxed'>
        A few things I have built or led, and why they mattered to me. The full
        history, role by role, is in{' '}
        <a href={RESUME_HREF} className={inlineLink}>
          my résumé
        </a>
        .
      </p>
      <ul className='mt-6 space-y-5'>
        {stories.map((story) => (
          <li
            key={story.title}
            className='bg-surface border-line rounded-card border p-5'
          >
            <h3 className='text-heading text-lg leading-snug font-semibold'>
              {story.title}
            </h3>
            <p className='text-muted mt-1 text-sm'>{story.where}</p>
            <div className='text-ink mt-3 space-y-3 text-[0.9375rem] leading-relaxed'>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {story.links && (
              <div className='mt-3 flex flex-wrap gap-x-5 gap-y-1'>
                {story.links.map((link) => (
                  <StoryLink key={link.href} {...link} />
                ))}
              </div>
            )}
            <div className='mt-4 flex flex-wrap gap-2'>
              {story.tags.map((tag) => (
                <TechTag key={tag} name={tag} exact />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
