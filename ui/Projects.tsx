import { AUTARK8S_REPO_URL } from '@/lib/services';
import ProjectItem, { ProjectItemProps } from '@/ui/ProjectItem';

const projects: ProjectItemProps[] = [
  {
    title: 'autark8s',
    link: AUTARK8S_REPO_URL,
    tags: ['Kubernetes', 'Talos Linux', 'FluxCD', 'OpenTofu', 'Ansible'],
    description: `
        Kubernetes on servers you run yourself, with everything a server or a cluster runs described in one Git repository.
        A starting point for bare metal without a cloud provider's control plane.
        `,
  },
  {
    title: 'willy',
    link: 'https://github.com/a-h-i/willy',
    tags: ['TypeScript', 'Bun', 'Hono', 'React', 'NATS', 'MCP', 'Ollama'],
    description: `
    A local AI sales assistant for a small consulting team.
    Pipelines you edit find companies, collect findings that each cite their source, and rate the fit for each service you sell.
    It runs on local models through Ollama, and your own assistant drafts outreach over MCP.
    `,
  },
  {
    title: 'Bugsink App for Grafana',
    link: 'https://github.com/a-h-i/grafana-bugsink-app',
    tags: ['Go', 'TypeScript', 'React', 'Grafana', 'Observability'],
    description: `
    A Grafana app plugin for Bugsink error tracking.
    Browse and triage issues inside Grafana, and jump from an error to its trace in Tempo and its logs in Loki.
    `,
  },
  {
    title: 'Pedal',
    link: 'https://github.com/a-h-i/pedal',
    tags: ['C++', 'Audio', 'DSP', 'Embedded'],
    description: `
    Realtime audio effects for guitar.
    Provides equalizer, delay & tremolo effects with variable settings and realtime control.
    Implemented using teensy4.1 microcontroller.
    `,
  },
  {
    title: 'Askier',
    link: 'https://github.com/a-h-i/askier',
    tags: ['C++', 'Image processing', 'OpenCV', 'Qt', 'OpenCL', 'TBB'],
    description: `
    Application for creating ASCII art from images, videos and live camera feeds.
    GPU accelerated ASCII art generation using OpenCL.
    `,
  },
  {
    title: 'Midas Algo Trader',
    link: 'https://github.com/a-h-i/midas',
    tags: ['C++', 'Financial', 'Statistics', 'Concurrent'],
    description: `
        Algorithmic trader using IBKR API for momentum exploit. Trades futures and high volatility stocks
        `,
  },
  {
    title: 'SPDX Parser',
    description:
      'Python parser libraries for the SPDX format. Built as part of Google Summer of Code 2014.',
    link: 'https://github.com/ah450/spdx-tools-python',
    tags: ['Python'],
  },
];

export default function Projects() {
  return (
    <section id='projects' className='scroll-mt-24'>
      <h2 className='text-accent text-sm font-semibold tracking-widest uppercase'>
        Projects
      </h2>
      <div className='mt-6 grid gap-5 md:grid-cols-2'>
        {projects.map((project) => (
          <ProjectItem
            title={project.title}
            description={project.description}
            tags={project.tags}
            link={project.link}
            key={project.title}
          />
        ))}
      </div>
    </section>
  );
}
