import type { Metadata } from 'next';
import { COMPANY } from '@/lib/company';
import { CONTACT_EMAIL } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Company · Ahmed H. Ismail',
  description: 'The company behind this site and its services.',
  alternates: { canonical: '/company' },
};

const details = [
  { label: 'Name', value: COMPANY.name },
  { label: 'Type', value: COMPANY.type },
  { label: 'Registered office', value: COMPANY.seat },
  { label: 'Registered at', value: COMPANY.registry },
  {
    label: 'Registration and tax number (NIPC)',
    value: COMPANY.registrationNumber,
  },
  { label: 'VAT number', value: COMPANY.vatNumber },
  { label: 'Share capital', value: COMPANY.shareCapital },
  { label: 'Activity', value: COMPANY.activity },
];

export default function CompanyPage() {
  return (
    <div>
      <h1 className='text-heading text-3xl font-bold tracking-tight sm:text-4xl'>
        Company
      </h1>
      <p className='text-ink mt-6 leading-relaxed'>
        This site and the services on it are offered through my company.
      </p>
      <dl className='bg-surface ring-line rounded-card mt-8 divide-y divide-white/5 ring-1'>
        {details.map((item) => (
          <div
            key={item.label}
            className='grid gap-1 p-5 sm:grid-cols-[14rem_1fr] sm:gap-4'
          >
            <dt className='text-muted text-sm'>{item.label}</dt>
            <dd className='text-ink text-sm'>{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className='text-ink mt-8 leading-relaxed'>
        Contact:{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className='text-accent-soft hover:text-emerald-200'
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
