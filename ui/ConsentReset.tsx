'use client';

export default function ConsentReset() {
  return (
    <button
      type='button'
      className='ring-rule text-ink hover:text-heading inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-medium ring-1 hover:ring-white/30'
      onClick={() => {
        localStorage.removeItem('consent.v1');
        window.location.reload();
      }}
    >
      Change my choice
    </button>
  );
}
