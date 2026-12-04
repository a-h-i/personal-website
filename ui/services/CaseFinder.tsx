'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowDown,
  CalendarClock,
  Check,
  Copy,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { bookingUrl } from '@/lib/booking';
import { ALL_SERVICES_ID, getPriority, UNSURE } from '@/lib/priorities';
import { resultFor } from '@/lib/engine/result';
import { CONTACT_EMAIL, CONTACT_HREF } from '@/lib/services';
import { primaryAction, quietAction } from '@/ui/actions';
import {
  CircumstanceStep,
  FinderPanel,
  FollowUpStep,
  questionHeading,
  StartStep,
  StepLayer,
} from '@/ui/services/FinderParts';
import StatementOfWork from '@/ui/services/StatementOfWork';

interface Answers {
  caseId?: string;
  feel?: string[];
  then?: string;
  question?: 2 | 3;
}

function queryFor({ caseId, feel = [], then, question }: Answers): string {
  if (!caseId) {
    return '';
  }
  return [
    `?case=${caseId}`,
    feel.length > 0 && `feel=${feel.join(',')}`,
    then && `then=${then}`,
    question && `q=${question}`,
  ]
    .filter(Boolean)
    .join('&');
}

function go(answers: Answers, push = true) {
  const url = queryFor(answers) || window.location.pathname;
  window.history[push ? 'pushState' : 'replaceState'](null, '', url);
}

export default function CaseFinder() {
  const params = useSearchParams();
  const [copied, setCopied] = useState(false);

  const current = getPriority(params.get('case'));
  const feel = (params.get('feel') ?? '')
    .split(',')
    .filter((id) => current?.symptoms.some((symptom) => symptom.id === id));
  const followUp = current?.followUp;
  const option = followUp?.options.find(
    (candidate) => candidate.id === params.get('then'),
  );
  const asked = params.get('q');
  const undecided = current === UNSURE && feel.length === 0;
  const question = !current
    ? 1
    : asked === '2'
      ? 2
      : asked === '3' && followUp && !undecided
        ? 3
        : 'result';
  const answers = { caseId: current?.id, feel, then: option?.id };
  const afterCircumstances = followUp ? ({ question: 3 } as const) : {};

  function toggle(id: string) {
    go(
      {
        ...answers,
        question: 2,
        feel: feel.includes(id)
          ? feel.filter((other) => other !== id)
          : [...feel, id],
      },
      false,
    );
  }

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
  }

  const back = {
    1: undefined,
    2: () => go({}),
    3: () => go({ ...answers, question: 2 }),
    result: () => go({ ...answers, question: followUp && !undecided ? 3 : 2 }),
  }[question];

  const result = current && resultFor(current, feel, option?.id);

  const resultLink = `${process.env.NEXT_PUBLIC_HOST}/services${queryFor(answers)}`;
  const book = result && (
    <a
      href={bookingUrl(result.call, `${result.name}\n${resultLink}`)}
      target='_blank'
      rel='noopener'
      className={primaryAction}
    >
      <CalendarClock aria-hidden className='h-[1.125rem] w-[1.125rem]' />
      {result.call === 'urgent'
        ? 'Book an urgent call'
        : 'Book a 20-minute scoping call'}
      <span className='sr-only'> (opens in a new tab)</span>
    </a>
  );

  return (
    <FinderPanel
      question={question}
      questions={current && !followUp ? 2 : 3}
      onBack={back}
    >
      {question === 1 && (
        <StartStep
          mode='live'
          onPick={(id) => go({ caseId: id, question: 2 })}
          onUnsure={() => go({ caseId: UNSURE.id, question: 2 })}
        />
      )}

      {question === 2 && current && (
        <CircumstanceStep
          item={current}
          feel={feel}
          onPick={(id) =>
            go({ caseId: current.id, feel: [id], ...afterCircumstances })
          }
          onToggle={toggle}
          onContinue={() => go({ ...answers, ...afterCircumstances })}
          onSkip={() =>
            go({
              caseId: current.id,
              ...(current === UNSURE ? {} : afterCircumstances),
            })
          }
        />
      )}

      {question === 3 && followUp && (
        <FollowUpStep
          path={followUp}
          selected={option?.id}
          onPick={(id) => go({ ...answers, then: id })}
          onUnsure={() => go({ ...answers, then: undefined })}
        />
      )}

      {question === 'result' && undecided && (
        <StepLayer>
          <h2 tabIndex={-1} className={questionHeading}>
            Then start with a conversation
          </h2>
          <p className='text-ink mt-3 leading-relaxed'>
            Book a 20-minute intro call and tell me what you run and what
            worries you. I tell you where I would start, or that you don’t need
            me. If you would rather write, I reply within two working days.
          </p>
          <div className='mt-6 flex flex-wrap items-center gap-x-6 gap-y-2'>
            <a
              href={bookingUrl('intro', resultLink)}
              target='_blank'
              rel='noopener'
              className={primaryAction}
            >
              <CalendarClock
                aria-hidden
                className='h-[1.125rem] w-[1.125rem]'
              />
              Book a 20-minute intro call
            </a>
            <a href={CONTACT_HREF} className={quietAction}>
              <Mail aria-hidden className='h-4 w-4' />
              {CONTACT_EMAIL}
            </a>
            <a href={`#${ALL_SERVICES_ID}`} className={quietAction}>
              <ArrowDown aria-hidden className='h-4 w-4' />
              View all services
            </a>
          </div>
        </StepLayer>
      )}

      {question === 'result' && current && !undecided && (
        <StepLayer wide>
          <StatementOfWork result={result!} action={book} />
          <div className='mt-7 flex flex-wrap items-center gap-x-6 gap-y-2'>
            {book}
            <button type='button' onClick={copyLink} className={quietAction}>
              {copied ? (
                <Check aria-hidden className='h-4 w-4' />
              ) : (
                <Copy aria-hidden className='h-4 w-4' />
              )}
              {copied ? 'Link copied' : 'Copy the link'}
            </button>
            <a href={`#${ALL_SERVICES_ID}`} className={quietAction}>
              <ArrowDown aria-hidden className='h-4 w-4' />
              View all services
            </a>
            <button
              type='button'
              onClick={() => go({})}
              className={quietAction}
            >
              <RotateCcw aria-hidden className='h-4 w-4' />
              Start over
            </button>
          </div>
        </StepLayer>
      )}
    </FinderPanel>
  );
}
