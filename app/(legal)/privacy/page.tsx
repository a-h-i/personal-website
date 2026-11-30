import type { Metadata } from 'next';
import { COMPANY } from '@/lib/company';
import { CONTACT_EMAIL } from '@/lib/services';
import ConsentReset from '@/ui/ConsentReset';

export const metadata: Metadata = {
  title: 'Privacy · Ahmed H. Ismail',
  description: 'What this site records about a visit, and your choices.',
  alternates: { canonical: '/privacy' },
};

const h2 = 'text-heading mt-10 text-xl font-semibold';
const p = 'text-ink mt-4 leading-relaxed';

export default function PrivacyPage() {
  return (
    <div>
      <h1 className='text-heading text-3xl font-bold tracking-tight sm:text-4xl'>
        Privacy
      </h1>
      <p className='text-muted mt-3 text-sm'>Last updated 30 November 2026</p>

      <h2 className={h2}>Who is responsible</h2>
      <p className={p}>
        This site is run by {COMPANY.name}, my company, registered in{' '}
        {COMPANY.seat}. It is responsible for the data described here. Write to{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className='text-accent-soft hover:text-emerald-200'
        >
          {CONTACT_EMAIL}
        </a>{' '}
        about anything on this page.
      </p>

      <h2 className={h2}>What the site records</h2>
      <p className={p}>
        <strong className='text-heading font-semibold'>
          Until you answer the banner:
        </strong>{' '}
        nothing is sent to the analytics service.
      </p>
      <p className={p}>
        <strong className='text-heading font-semibold'>If you accept:</strong>{' '}
        the site uses an analytics service hosted in the EU to record page
        views, the page you came from, clicks on links and buttons, your browser
        and device type, and your IP address. It keeps an identifier in your
        browser, in a cookie and in local storage, so that your visits count as
        one visitor.
      </p>
      <p className={p}>
        <strong className='text-heading font-semibold'>If you reject:</strong>{' '}
        nothing is sent to the analytics service, and it stores nothing in your
        browser. Only your answer is saved there, so the banner doesn’t ask
        again.
      </p>
      <p className={p}>
        <strong className='text-heading font-semibold'>Hosting:</strong> the
        site is served by a cloud hosting provider. Like any web server, it
        receives your IP address and the pages you request in order to deliver
        them.
      </p>
      <p className={p}>
        <strong className='text-heading font-semibold'>Email:</strong> if you
        write to me, your message is kept in my mailbox, with an email provider
        in the EU.
      </p>
      <p className={p}>
        There is no advertising and no tracking across other sites, and I don’t
        sell or share data.
      </p>

      <h2 className={h2}>Your choices</h2>
      <p className={p}>
        You can change your answer to the banner at any time. The button below
        clears it and asks you again.
      </p>
      <div className='mt-4'>
        <ConsentReset />
      </div>
      <p className={p}>
        You can ask for a copy of the data held about you, or for it to be
        corrected or deleted, by writing to the address above. You can also
        complain to the Portuguese data protection authority, the Comissão
        Nacional de Proteção de Dados (CNPD).
      </p>
    </div>
  );
}
