import { ArrowUpRight } from 'lucide-react';
import TechTag from '@/ui/TechTag';

export interface ProjectItemProps {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export default function ProjectItem(props: ProjectItemProps) {
  return (
    <article className='group bg-surface border-line rounded-card relative border p-5 transition hover:border-white/20'>
      <div className='flex items-center justify-between'>
        <h3 className='text-base font-semibold'>
          <a
            href={props.link}
            className='after:rounded-card group-hover:underline after:absolute after:inset-0'
          >
            {props.title}
          </a>
        </h3>
        <ArrowUpRight aria-hidden className='text-muted h-4 w-4' />
      </div>
      <p className='text-ink mt-2 text-sm'>{props.description}</p>
      <div className='mt-3 flex flex-wrap gap-2'>
        {props.tags.map((tag) => (
          <TechTag key={tag} name={tag} exact />
        ))}
      </div>
    </article>
  );
}
