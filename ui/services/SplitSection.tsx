import React from 'react';

export default function SplitSection({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className='max-w-2xl scroll-mt-24 lg:grid lg:max-w-none lg:grid-cols-[1fr_2fr] lg:gap-16'
    >
      <div className='lg:sticky lg:top-16 lg:self-start'>
        <h2 className='text-heading text-2xl font-bold tracking-tight'>
          {title}
        </h2>
        {intro && (
          <div className='text-ink mt-5 space-y-4 leading-relaxed'>{intro}</div>
        )}
      </div>
      <div className='mt-7 lg:mt-0'>{children}</div>
    </section>
  );
}
