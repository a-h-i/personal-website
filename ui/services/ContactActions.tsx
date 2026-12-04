import { CalendarClock, Mail } from 'lucide-react';
import { bookingUrl } from '@/lib/booking';
import { CONTACT_EMAIL, CONTACT_HREF } from '@/lib/services';
import { primaryAction, quietAction } from '@/ui/actions';

/** The two ways to reach me from a page: the intro call, and email beside it. */
export default function ContactActions() {
  return (
    <div className='flex flex-wrap items-center gap-x-6 gap-y-2'>
      <a
        href={bookingUrl('intro')}
        target='_blank'
        rel='noopener'
        className={primaryAction}
      >
        <CalendarClock aria-hidden className='size-[1.125rem]' />
        Book a 20-minute intro call
        <span className='sr-only'> (opens in a new tab)</span>
      </a>
      <a href={CONTACT_HREF} className={quietAction}>
        <Mail aria-hidden className='size-4' />
        {CONTACT_EMAIL}
      </a>
    </div>
  );
}
