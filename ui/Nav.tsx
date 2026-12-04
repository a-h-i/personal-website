'use client';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import Image from 'next/image';
import useScrollSpy from '@/lib/hooks/useScrollSpy.hook';
import { RESUME_HREF } from '@/lib/resume';
import { accentAction, outlineAction, primaryAction } from '@/ui/actions';
import { clsx } from 'clsx';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Writing', href: '#writing' },
  { name: 'Projects', href: '#projects' },
  { name: 'Stack', href: '#stack' },
];

const sectionIds = navItems.map((item) => item.href.replace('#', ''));

export default function Nav() {
  const activeId = useScrollSpy(sectionIds);
  return (
    <header className='lg:sticky lg:top-16 lg:self-start'>
      <a
        href='#content'
        className={clsx(
          primaryAction,
          'fixed top-4 left-4 z-50 not-focus:sr-only',
        )}
      >
        Skip to content
      </a>
      <h1 className='text-heading text-3xl font-bold tracking-tight sm:text-4xl'>
        Ahmed H. Ismail
      </h1>
      <p className='text-muted mt-2'>Senior Full‑Stack & Platform Engineer</p>
      <p className='text-ink mt-4 max-w-sm'>
        Real-time and AI-powered web products, high-throughput services, and the
        Kubernetes platforms underneath them. Porto, Portugal · remote.
      </p>
      <div className='mt-5 flex flex-wrap items-center gap-3'>
        <Link href='/services' className={accentAction}>
          Work with me <ArrowUpRight aria-hidden className='h-4 w-4' />
        </Link>
        <a href={RESUME_HREF} className={outlineAction}>
          Full résumé <ArrowUpRight aria-hidden className='h-4 w-4' />
        </a>
      </div>
      <nav aria-label='Sections' className='mt-10 hidden lg:block'>
        <ul className='space-y-2'>
          {navItems.map((item) => {
            const isActive = activeId === item.href.replace('#', '');
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className='group text-muted hover:text-heading aria-[current]:bg-surface rounded-control flex items-center gap-3 px-2 py-2 text-sm font-medium'
                >
                  <span className='bg-rule group-hover:bg-accent group-focus-visible:bg-accent group-aria-[current]:bg-accent h-px w-6 transition group-hover:w-10 group-focus-visible:w-10 group-aria-[current]:w-10' />
                  <span className='group-focus-visible:text-heading text-xs tracking-widest uppercase'>
                    {item.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className='text-muted mt-10 flex items-center gap-4'>
        <a
          href='https://github.com/a-h-i'
          aria-label='GitHub'
          className='bg-accent-strong border-line hover:text-heading rounded-control border p-2 transition hover:border-white'
        >
          <Image src='/github.svg' alt='github' width={16} height={16} />
        </a>
        <a
          href='https://stackoverflow.com/users/1345339/a-h'
          aria-label='Stack Overflow'
          className='bg-accent-strong border-line hover:text-heading rounded-control border p-2 transition hover:border-white'
        >
          <Image
            src='/stackoverflow.svg'
            alt='stack overflow'
            width={16}
            height={16}
          />
        </a>
        <a
          href='https://www.linkedin.com/in/ah450/'
          aria-label='LinkedIn'
          className='bg-accent-strong border-line hover:text-heading rounded-control border p-2 transition hover:border-white'
        >
          <Image src='/linkedin.png' alt='linkedin' width={16} height={16} />
        </a>
        <a
          href='mailto:ahm3d.hisham@gmail.com'
          aria-label='Email'
          className='bg-accent-strong border-line hover:text-heading rounded-control border p-2 transition hover:border-white'
        >
          <Mail color='black' className='h-4 w-4' />
        </a>
        <a
          href='https://medium.com/@ahm3d.hisham'
          aria-label='Medium'
          className='bg-accent-strong border-line hover:text-heading rounded-control border p-2 transition hover:border-white'
        >
          <Image alt='medium' src='/medium.svg' width={16} height={16} />
        </a>
      </div>
    </header>
  );
}
