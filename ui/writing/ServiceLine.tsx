import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { Service } from '@/lib/services';

export default function ServiceLine({
  service,
  first,
}: {
  service: Service;
  first: boolean;
}) {
  return (
    <aside
      className={clsx(
        'bg-surface ring-line rounded-card p-5 ring-1',
        first ? 'mt-14' : 'mt-6',
      )}
    >
      <h2 className='text-accent text-sm font-semibold tracking-widest uppercase'>
        Work with me
      </h2>
      <p className='text-ink mt-2 text-sm leading-relaxed'>
        This series is the case study for{' '}
        <strong className='text-heading font-semibold'>{service.title}</strong>:{' '}
        {service.postLine}
      </p>
      <Link
        href={`/services#${service.slug}`}
        className='text-accent-soft mt-3 inline-flex items-center gap-2 text-sm hover:text-emerald-200'
      >
        See how it works <ArrowUpRight className='h-4 w-4' />
      </Link>
    </aside>
  );
}
