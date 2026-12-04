'use client';

import { outlineAction } from '@/ui/actions';

export default function ConsentReset() {
  return (
    <button
      type='button'
      className={outlineAction}
      onClick={() => {
        localStorage.removeItem('consent.v1');
        window.location.reload();
      }}
    >
      Change my choice
    </button>
  );
}
