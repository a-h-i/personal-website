import Image from 'next/image';
import me from '@/public/me_wide.jpg';

export default function About() {
  return (
    <section id='about' className='scroll-mt-24'>
      <h2
        id='content'
        tabIndex={-1}
        className='text-accent scroll-mt-24 text-sm font-semibold tracking-widest uppercase outline-none'
      >
        About
      </h2>
      {/*
        Kept at its native 16:9 rather than cropped square: a tight crop makes
        the hand and pastry the subject, where the wide frame reads as a candid
        environmental portrait. Framed like the site's cards so it belongs.
        priority because this is the first section, so it is the LCP element.
      */}
      <div className='border-line rounded-card mt-6 overflow-hidden border'>
        <Image
          src={me}
          alt='Ahmed H. Ismail on a city street, looking at the camera'
          placeholder='blur'
          preload
          fetchPriority='high'
          sizes='(min-width: 1152px) 704px, (min-width: 768px) 62vw, 100vw'
          className='h-auto w-full'
        />
      </div>
      <div className='text-ink mt-6 space-y-4 leading-relaxed'>
        <p>
          I’m Ahmed. I build web products end to end, and the platforms they run
          on. I have been doing it for over a decade, and I’m based in Porto,
          working with teams across the EU and the US.
        </p>
        <p>
          Most of my career has been in startups, or in more established
          companies that still have that culture, with real accountability, room
          to take initiative and a fast pace. That’s where I’m at my best, and I
          like the controlled chaos and the pressure that comes with it. I find
          the gaps in our product and our processes, pitch solutions and work
          them out with the team, and I put first the changes that give the
          business the most for the effort they take.
        </p>
        <p>
          I like owning features from start to finish, not just as a profile
          line. I really do geek out on observability, telemetry, load tests and
          cost optimization. I love designing systems to scale, then watching
          the design handle real load. Most of what I’m proud of started as
          something that worked fine until our needs outgrew it.
        </p>
        <p>
          Lately that has meant AI-powered products shipped with sensible
          guardrails, a move from the cloud to our own bare metal, and leading
          engineering teams. I care about tests, observability, disaster
          recovery plans and writing things down, because they are what let a
          small team move fast without breaking what its customers rely on. That
          matters even more now that so much code is written with AI.
        </p>
      </div>
    </section>
  );
}
