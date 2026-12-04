import Link from 'next/link';
import { COMPANY } from '@/lib/company';
import { CONTACT_EMAIL } from '@/lib/services';

const groups = [
  {
    label: 'Site',
    links: [
      { name: 'Home', href: '/' },
      { name: 'Writing', href: '/writing' },
      { name: 'Services', href: '/services' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'RSS', href: '/writing/feed.xml' },
    ],
  },
  {
    label: 'Contact',
    links: [
      { name: 'Email', href: `mailto:${CONTACT_EMAIL}` },
      { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ah450/' },
      { name: 'GitHub', href: 'https://github.com/a-h-i' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { name: 'Privacy', href: '/privacy' },
      { name: 'Company', href: '/company' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className='border-line mt-20 grid grid-cols-3 gap-x-6 gap-y-8 border-t pt-8 text-sm sm:grid-cols-[1fr_1fr_1fr_auto]'>
      <nav aria-label='Footer' className='contents'>
        {groups.map((group) => (
          <div key={group.label}>
            <p className='text-muted text-xs tracking-widest uppercase'>
              {group.label}
            </p>
            <ul className='mt-3 space-y-2'>
              {group.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('/') && !link.href.endsWith('.xml') ? (
                    <Link href={link.href} className='hover:text-heading'>
                      {link.name}
                    </Link>
                  ) : (
                    <a href={link.href} className='hover:text-heading'>
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <p className='text-muted col-span-3 text-xs leading-relaxed sm:col-span-1 sm:text-right'>
        {COMPANY.name}
        <br />
        {COMPANY.seat} · NIPC {COMPANY.registrationNumber}
      </p>
    </footer>
  );
}
