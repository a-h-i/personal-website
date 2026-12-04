import React from 'react';

/** The page's two-column rhythm: a heading column that stays in view, and the content beside it. */
export function Split({
  aside,
  children,
  ...props
}: Omit<React.ComponentProps<'section'>, 'className'> & {
  aside: React.ReactNode;
}) {
  return (
    <section
      className='max-w-2xl scroll-mt-24 lg:grid lg:max-w-none lg:grid-cols-[1fr_2fr] lg:gap-16'
      {...props}
    >
      <div className='lg:sticky lg:top-16 lg:self-start'>{aside}</div>
      <div className='mt-7 lg:mt-0'>{children}</div>
    </section>
  );
}

export default function SplitSection({
  id,
  kicker,
  title,
  intro,
  children,
}: {
  id?: string;
  kicker?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Split
      id={id}
      aside={
        <>
          {kicker && (
            <p className='text-accent mb-2 text-sm font-semibold tracking-widest uppercase'>
              {kicker}
            </p>
          )}
          <h2 className='text-heading text-2xl font-bold tracking-tight'>
            {title}
          </h2>
          {intro && (
            <div className='text-ink mt-5 space-y-4 leading-relaxed'>
              {intro}
            </div>
          )}
        </>
      }
    >
      {children}
    </Split>
  );
}
