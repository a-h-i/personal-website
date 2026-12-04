'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { RESUME_HREF } from '@/lib/resume';

const pages = [
  { name: 'Writing', href: '/writing' },
  { name: 'Services', href: '/services' },
  { name: 'Pricing', href: '/pricing' },
];

export default function ReadingNav() {
  const pathname = usePathname();
  return (
    <nav aria-label='Primary' className='flex gap-5 text-sm'>
      {pages.map((page) => {
        const isActive =
          pathname === page.href || pathname.startsWith(`${page.href}/`);
        return (
          <Link
            key={page.href}
            href={page.href}
            aria-current={isActive ? 'page' : undefined}
            className={clsx('hover:text-heading', {
              'text-heading decoration-accent underline decoration-2 underline-offset-8':
                isActive,
            })}
          >
            {page.name}
          </Link>
        );
      })}
      <a href={RESUME_HREF} className='hover:text-heading'>
        Résumé
      </a>
    </nav>
  );
}
