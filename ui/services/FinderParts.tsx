'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { AnimatePresence, useIsPresent, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { ALL_SERVICES_ID, PRIORITIES, Priority } from '@/lib/priorities';
import { CONTACT_HREF } from '@/lib/services';
import { primaryAction } from '@/ui/actions';
import Collapse from '@/ui/motion/Collapse';
import MotionProvider from '@/ui/motion/MotionProvider';
import { EASE_OUT } from '@/ui/motion/timing';

export const questionHeading =
  'text-heading text-2xl font-bold tracking-tight outline-none';
const questionHint = 'text-muted mt-1 text-sm';
const row =
  'group rounded-control flex w-full items-center justify-between gap-4 border p-4 text-left transition-colors duration-150 motion-reduce:transition-none';

const ADVANCE_DELAY_MS = 200;

const swap =
  'col-start-1 row-start-1 transition-[opacity,visibility,translate] motion-reduce:transition-none';
const swapIn = 'visible opacity-100 delay-100 duration-300';
const swapOut = 'invisible opacity-0 duration-150';

interface Advance {
  picked?: string;
  advance: (id: string, action?: () => void) => void;
}

const AdvanceContext = createContext<Advance>({
  advance: (_id, action) => action?.(),
});

/** Lights the chosen row for a moment before its action runs; one choice per step. */
function useAdvance(): Advance {
  const [picked, setPicked] = useState<string>();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return {
    picked,
    advance(id, action) {
      if (timer.current !== undefined || !action) {
        return;
      }
      setPicked(id);
      timer.current = window.setTimeout(action, ADVANCE_DELAY_MS);
    },
  };
}

/** The finder's frame: title, progress, Back, and the stack of steps inside. */
export function FinderPanel({
  question,
  questions = 3,
  onBack,
  children,
}: {
  question: number | 'result';
  questions?: number;
  onBack?: () => void;
  children: React.ReactNode;
}) {
  const done = question === 'result' ? questions : question - 1;
  return (
    <section
      id='find'
      aria-labelledby='find-title'
      className='rounded-card bg-accent-deep/20 border-accent-edge/50 scroll-mt-24 border p-6 sm:p-8'
    >
      <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
        <p
          id='find-title'
          className='text-accent text-sm font-semibold tracking-widest uppercase'
        >
          Find your starting point
        </p>
        <p className='text-muted text-sm'>
          {question === 'result'
            ? 'Your starting point'
            : `Question ${question} of ${questions}`}
        </p>
      </div>
      <div className='mt-3 flex gap-1.5' aria-hidden>
        {Array.from({ length: questions }, (_, index) => (
          <span
            key={index}
            className={clsx(
              'h-1 flex-1 rounded-full transition-colors duration-300',
              index < done
                ? 'bg-accent'
                : index === done
                  ? 'bg-accent-soft/60'
                  : 'bg-line',
            )}
          />
        ))}
      </div>
      <div className='mt-5 grid min-h-11 items-center'>
        <div
          inert={!onBack}
          className={clsx(swap, onBack ? swapIn : [swapOut, '-translate-x-2'])}
        >
          <button
            type='button'
            onClick={onBack}
            className='text-heading rounded-control border-accent-edge/50 hover:bg-accent-deep/40 inline-flex min-h-11 items-center gap-2 border px-4 font-semibold'
          >
            <ArrowLeft aria-hidden className='h-4 w-4' />
            Back
          </button>
        </div>
        <p
          aria-hidden={Boolean(onBack) || undefined}
          className={clsx(swap, 'text-ink text-sm', onBack ? swapOut : swapIn)}
        >
          A few short questions, then a starting point with its price.
        </p>
      </div>
      <MotionProvider>
        <FinderStack step={question === 'result' ? questions + 1 : question}>
          {children}
        </FinderStack>
      </MotionProvider>
    </section>
  );
}

const STEP_SHIFT_PX = 12;
const STEP_SWAP_MS = 450;

const stepMotion = {
  arriving: (travel: number) => ({ opacity: 0, x: travel * STEP_SHIFT_PX }),
  shown: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, delay: 0.1, ease: EASE_OUT },
  },
  leaving: (travel: number) => ({
    opacity: 0,
    x: -travel * STEP_SHIFT_PX,
    transition: { duration: 0.16, ease: 'easeIn' as const },
  }),
};

/** One step on screen: it fades in from the side the visitor is heading to, and out the other way; while leaving it can't be used. */
function StepFrame({
  ref,
  travel,
  children,
}: {
  ref?: React.Ref<HTMLDivElement>;
  travel: number;
  children: React.ReactNode;
}) {
  const present = useIsPresent();
  return (
    <m.div
      ref={ref}
      data-step
      inert={!present}
      aria-hidden={!present || undefined}
      custom={travel}
      variants={stepMotion}
      initial='arriving'
      animate='shown'
      exit='leaving'
    >
      {children}
    </m.div>
  );
}

/** Shows one step at a time: on a change of step the old one leaves, the height glides to the new one's, and the new one arrives with its heading focused. */
function FinderStack({
  step,
  children,
}: {
  step: number;
  children: React.ReactNode;
}) {
  const [at, setAt] = useState({ step, visit: 0, travel: 1 });
  const [height, setHeight] = useState<number>();
  const [swapping, setSwapping] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const travel = still ? 0 : at.travel;

  if (at.step !== step) {
    setSwapping(true);
    setAt({
      step,
      visit: at.visit + 1,
      travel: Math.sign(step - at.step),
    });
  }

  useEffect(() => {
    const el = content.current!;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (at.visit === 0) {
      return;
    }
    content.current
      ?.querySelector<HTMLElement>('[data-step]:not([inert]) h2')
      ?.focus();
    const timer = window.setTimeout(() => setSwapping(false), STEP_SWAP_MS);
    return () => window.clearTimeout(timer);
  }, [at.visit]);

  return (
    <m.div
      initial={false}
      animate={{ height: swapping && height ? height : 'auto' }}
      transition={{ duration: swapping && !still ? 0.32 : 0, ease: EASE_OUT }}
      className='-mx-1 mt-3 -mb-1 overflow-clip'
    >
      <div ref={content} className='relative p-1'>
        <AnimatePresence mode='popLayout' initial={false} custom={travel}>
          <StepFrame key={at.visit} travel={travel}>
            {children}
          </StepFrame>
        </AnimatePresence>
      </div>
    </m.div>
  );
}

/** One step of the finder: its content, a footer under it, and the one-choice highlight its rows share. */
export function StepLayer({
  wide = false,
  footer,
  children,
}: {
  wide?: boolean;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const advance = useAdvance();
  return (
    <AdvanceContext value={advance}>
      <div className={clsx('min-w-0', !wide && 'max-w-3xl')}>
        {children}
        {footer && (
          <div className='flex flex-wrap items-center gap-x-6 gap-y-2 pt-6'>
            {footer}
          </div>
        )}
      </div>
    </AdvanceContext>
  );
}

/** One answer that is chosen and followed in a single click; a link when it has an href. */
function OptionRow({
  href,
  onClick,
  selected = false,
  quiet = false,
  detail,
  children,
}: {
  href?: string;
  onClick?: () => void;
  selected?: boolean;
  quiet?: boolean;
  detail?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  const { picked, advance } = useContext(AdvanceContext);
  const lit = picked === id;
  const className = clsx(
    row,
    quiet ? 'text-sm' : 'font-semibold',
    lit
      ? 'bg-accent text-page border-accent'
      : [
          quiet ? 'text-ink' : 'text-heading',
          selected
            ? 'bg-accent-deep/40 border-accent-edge/50'
            : 'bg-surface border-line hover:bg-accent-deep/20 hover:border-accent-edge/50',
        ],
  );
  const content = (
    <>
      <span className='min-w-0'>
        {children}
        {detail && (
          <span className={clsx('font-normal', !lit && 'text-ink')}>
            : {detail}
          </span>
        )}
      </span>
      <ArrowRight
        aria-hidden
        className={clsx(
          'h-4 w-4 shrink-0 transition group-hover:translate-x-0.5',
          lit ? 'text-page' : 'text-accent-soft',
        )}
      />
    </>
  );
  return href ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <button
      type='button'
      onClick={() => advance(id, onClick)}
      className={className}
    >
      {content}
    </button>
  );
}

/** Question 1; as links to the cases when there is no script to pick with. */
export function StartStep({
  mode,
  onPick,
  onUnsure,
}: {
  mode: 'links' | 'live';
  onPick?: (id: string) => void;
  onUnsure?: () => void;
}) {
  const links = mode === 'links';
  return (
    <StepLayer
      footer={
        <p className='text-ink text-sm'>
          Already know what you need?{' '}
          <a
            href={`#${ALL_SERVICES_ID}`}
            className='text-accent-soft hover:text-accent-hover inline-flex items-center gap-1.5 font-semibold'
          >
            View all services <ArrowDown aria-hidden className='h-4 w-4' />
          </a>
        </p>
      }
    >
      <h2 tabIndex={-1} className={questionHeading}>
        What is your biggest priority right now?
      </h2>
      <p className={questionHint}>Pick the closest one.</p>
      <ul className='mt-4 space-y-2'>
        {PRIORITIES.map((item) => (
          <li key={item.id}>
            <OptionRow
              detail={item.line}
              href={links ? `#${item.anchor}` : undefined}
              onClick={() => onPick?.(item.id)}
            >
              {item.label}
            </OptionRow>
          </li>
        ))}
        <li>
          <OptionRow
            quiet
            href={links ? CONTACT_HREF : undefined}
            onClick={onUnsure}
          >
            Not sure, help me decide
          </OptionRow>
        </li>
      </ul>
    </StepLayer>
  );
}

/** A circumstance that can be ticked alongside others. */
function CheckRow({
  checked,
  label,
  text,
  onChange,
}: {
  checked: boolean;
  label: string;
  text: string;
  onChange: () => void;
}) {
  return (
    <label
      className={clsx(
        'rounded-control has-[:focus-visible]:outline-accent text-ink flex cursor-pointer items-start gap-3 border p-4 leading-snug has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
        checked
          ? 'bg-accent-deep/40 border-accent-edge/50'
          : 'bg-surface border-line hover:border-accent-edge/50',
      )}
    >
      <input
        type='checkbox'
        checked={checked}
        onChange={onChange}
        className='sr-only'
      />
      <span
        aria-hidden
        className={clsx(
          'rounded-inset mt-0.5 flex size-4.5 shrink-0 items-center justify-center border',
          checked ? 'bg-accent text-page border-accent' : 'border-muted',
        )}
      >
        {checked && <Check className='h-3.5 w-3.5' />}
      </span>
      <span className='min-w-0'>
        <span className='text-heading font-semibold'>{label}</span>: {text}
      </span>
    </label>
  );
}

/** Question 2: what is true for them; one answer or several, as the path asks. */
export function CircumstanceStep({
  item,
  feel = [],
  onPick,
  onToggle,
  onContinue,
  onSkip,
}: {
  item: Priority;
  feel?: string[];
  onPick?: (id: string) => void;
  onToggle?: (id: string) => void;
  onContinue?: () => void;
  onSkip?: () => void;
}) {
  const any = item.ask.mode === 'any';
  const skip = (
    <OptionRow quiet onClick={onSkip}>
      Not sure, skip this
    </OptionRow>
  );
  return (
    <StepLayer
      footer={
        any && (
          <button
            type='button'
            disabled={feel.length === 0}
            onClick={onContinue}
            className={primaryAction}
          >
            Continue <ArrowRight aria-hidden className='h-4 w-4' />
          </button>
        )
      }
    >
      <fieldset>
        <legend>
          <h2 tabIndex={-1} className={questionHeading}>
            {item.ask.question}
          </h2>
        </legend>
        <p className={questionHint}>
          {any ? 'Select any that fit.' : 'Pick one.'}
        </p>
        <ul className='mt-4 space-y-2'>
          {item.symptoms.map((entry) => (
            <li key={entry.id}>
              {any ? (
                <CheckRow
                  checked={feel.includes(entry.id)}
                  label={entry.label}
                  text={entry.text}
                  onChange={() => onToggle?.(entry.id)}
                />
              ) : (
                <OptionRow
                  selected={feel.includes(entry.id)}
                  detail={entry.text}
                  onClick={() => onPick?.(entry.id)}
                >
                  {entry.label}
                </OptionRow>
              )}
            </li>
          ))}
          {!any && <li>{skip}</li>}
        </ul>
      </fieldset>
      {any && (
        <Collapse open={feel.length === 0} className='-mx-1 -mb-1 px-1 pb-1'>
          <p className='text-muted my-2 text-xs tracking-widest uppercase'>
            or
          </p>
          {skip}
        </Collapse>
      )}
    </StepLayer>
  );
}

/** Question 3: the way of working, one choice. */
export function FollowUpStep({
  path,
  selected,
  onPick,
  onUnsure,
}: {
  path: NonNullable<Priority['followUp']>;
  selected?: string;
  onPick?: (id: string) => void;
  onUnsure?: () => void;
}) {
  return (
    <StepLayer>
      <h2 tabIndex={-1} className={questionHeading}>
        {path.question}
      </h2>
      <p className={questionHint}>Pick one.</p>
      <ul className='mt-4 space-y-2'>
        {path.options.map((candidate) => (
          <li key={candidate.id}>
            <OptionRow
              selected={selected === candidate.id}
              detail={candidate.line}
              onClick={() => onPick?.(candidate.id)}
            >
              {candidate.label}
            </OptionRow>
          </li>
        ))}
        <li>
          <OptionRow quiet onClick={onUnsure}>
            Not sure yet
          </OptionRow>
        </li>
      </ul>
    </StepLayer>
  );
}
