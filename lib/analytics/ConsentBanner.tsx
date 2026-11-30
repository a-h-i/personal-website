'use client';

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
      aria-modal='true'
      aria-labelledby='consent-title'
      className='bg-page text-muted rounded-card fixed bottom-2 z-50 mx-auto w-[80dvw] border p-4 shadow-xl shadow-slate-800 selection:bg-teal-300 selection:text-teal-900'
    >
      <div>
        <div className='flex items-start gap-4'>
          <div className='flex-1'>
            <h2 id='consent-title' className='text-base font-semibold'>
              Privacy & cookies
            </h2>
            <p className='text-ink mt-1 text-sm'>
              We use analytics to understand visits, referrers, and interaction.{' '}
              <a href='/privacy' className='text-accent-soft hover:underline'>
                Privacy notice
              </a>
            </p>
          </div>
        </div>
        <div className='mt-4 flex flex-wrap items-center justify-between gap-3'>
          <div className='flex gap-2'>
            <button
              className='ring-line cursor-pointer rounded-[calc(var(--radius-card)-1rem)] px-4 py-2 text-sm ring-1 hover:underline'
              onClick={() => props.onSave({ analytics: false })}
            >
              Reject
            </button>
            <button
              className='ring-line cursor-pointer rounded-[calc(var(--radius-card)-1rem)] px-4 py-2 text-sm ring-1 hover:underline'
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
