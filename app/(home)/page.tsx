import About from '@/ui/About';
import Stack from '@/ui/Stack';
import Work from '@/ui/Work';
import Projects from '@/ui/Projects';
import Writing from '@/ui/Writing';
import type { Metadata } from 'next';
import { profileJsonLd } from '@/lib/structuredData';
import JsonLd from '@/ui/JsonLd';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <section className='space-y-24'>
      <JsonLd data={profileJsonLd()} />
      <About />
      <Work />
      <Writing />
      <Projects />
      <Stack />
    </section>
  );
}
