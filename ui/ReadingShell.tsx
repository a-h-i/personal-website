import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import ReadingNav from '@/ui/ReadingNav';
import SiteFooter from '@/ui/SiteFooter';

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
        <ReadingNav />
      </header>
      <main className='mt-12 md:mt-16'>{children}</main>
      <SiteFooter />
    </div>
  );
}
