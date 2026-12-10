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
      'I wrote the platform that moved us off Azure and onto bare metal we rent ourselves. That was three Kubernetes clusters on five servers in the first month, all of it defined in Git, with every change passing 24 static checks and about 570 tests before it reaches a server. I am writing up how we got there, and the platform is open source as autark8s.',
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
    title: 'An engineering department, started from nothing',
    where: 'Refound · 2025',
    paragraphs: [
      'I came in on a fixed-term contract as lead architect and team lead for an AI coaching product built on cooperating LangGraph agents with MCP and custom tools. There was no engineering when I arrived, and four months later a paid beta served about 5,000 paying users.',
      'I led a team of five and set up what it runs on, from the CI/CD pipeline and the testing standards to the habits that let a small team ship agents to real users without holding its breath. A contract ends, so the goal was a team that keeps going without me.',
    ],
    tags: ['LangGraph', 'MCP', 'Next.js', 'Python', 'Playwright'],
  },
  {
    title: 'Millions of events a minute, each handled once',
    where: 'Tari Labs · 2022 to 2025',
    paragraphs: [
      'As technical lead I owned the architecture of a platform that aggregates data across blockchains, and led the team that built it. Its heart was a real-time analysis layer on Redis Streams that scaled to millions of requests and events a minute, with low latency and every task executed exactly once.',
      'Around it sat NestJS services with PostgreSQL as the source of truth, purpose-built Elasticsearch indexes for ranked queries, TimescaleDB for time series, and a Kubernetes cluster I ran through GitOps. We held test coverage at 97%, which is how I slept.',
    ],
    tags: ['NestJS', 'Redis Streams', 'Elasticsearch', 'TimescaleDB'],
  },
  {
    title: 'Payments, where a lost task is someone’s money',
    where: 'Paymob · 2016',
    paragraphs: [
      'Early in my career I built backend services for electronic payments and mobile wallets, under Central Bank of Egypt regulation. It is where I learned that “it usually works” is not a standard.',
      'I built the background processing so that every payment task ran exactly once, and a failed one was set aside for inspection and replay instead of being silently dropped or processed twice. I have built that way ever since.',
    ],
    tags: ['Python', 'Celery', 'RabbitMQ', 'Fintech'],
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
