'use client';

import { inlineLink, outlineAction } from '@/ui/actions';

interface ConesnetBannerProps {
  open: boolean;
  onClose: () => void;
  onSave: (c: { analytics: boolean }) => void;
}

export default function ConsentBanner(props: ConesnetBannerProps) {
  if (!props.open) return null;

  return (
    <dialog
      open={props.open}
      aria-labelledby='consent-title'
      className='bg-page text-muted rounded-card selection:bg-accent-soft selection:text-page fixed bottom-2 z-50 mx-auto w-[80dvw] border p-4 shadow-xl shadow-slate-800'
    >
      <div>
        <div className='flex items-start gap-4'>
          <div className='flex-1'>
            <h2 id='consent-title' className='text-base font-semibold'>
              Privacy & cookies
            </h2>
            <p className='text-ink mt-1 text-sm'>
              We use analytics to understand visits, referrers, and interaction.{' '}
              <a href='/privacy' className={inlineLink}>
                Privacy notice
              </a>
            </p>
          </div>
        </div>
        <div className='mt-4 flex flex-wrap items-center justify-between gap-3'>
          <div className='flex gap-2'>
            <button
              type='button'
              className={outlineAction}
              onClick={() => props.onSave({ analytics: false })}
            >
              Reject
            </button>
            <button
              type='button'
              className={outlineAction}
              onClick={() => props.onSave({ analytics: true })}
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
