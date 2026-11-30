import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { RESUME_HREF } from '@/lib/resume';

export default function ReadingShell({
  width,
  children,
}: Readonly<{
  width: 'reading' | 'wide';
  children: React.ReactNode;
}>) {
  return (
    <div
      className={clsx(
        'mx-auto w-full px-6 py-8 md:py-12',
        width === 'wide' ? 'max-w-6xl md:px-8' : 'max-w-2xl',
      )}
    >
      <header className='flex items-baseline justify-between gap-4'>
        <Link
          href='/'
          className='text-heading hover:text-accent-soft font-semibold tracking-tight'
        >
          Ahmed H. Ismail
        </Link>
        <nav className='flex gap-5 text-sm'>
          <Link href='/writing' className='hover:text-heading'>
            Writing
          </Link>
          <Link href='/services' className='hover:text-heading'>
            Services
          </Link>
          <a href={RESUME_HREF} className='hover:text-heading'>
            Résumé
          </a>
        </nav>
      </header>
      <main className='mt-12 md:mt-16'>{children}</main>
      <footer className='border-line mt-20 flex justify-between gap-4 border-t pt-6 text-sm'>
        <Link href='/' className='hover:text-heading'>
          ahm3dhisham.com
        </Link>
        <a href='/writing/feed.xml' className='hover:text-heading'>
          RSS
        </a>
      </footer>
    </div>
  );
}
