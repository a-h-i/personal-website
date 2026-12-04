'use client';

import { clsx } from 'clsx';
import { AnimatePresence, useIsPresent, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { EASE_OUT } from '@/ui/motion/timing';

const shut = { height: 0, opacity: 0 };

function Fold({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const present = useIsPresent();
  const still = useReducedMotion();
  return (
    <m.div
      inert={!present}
      initial={shut}
      animate={{ height: 'auto', opacity: 1 }}
      exit={shut}
      transition={{ duration: still ? 0 : 0.24, ease: EASE_OUT }}
      className={clsx('flow-root overflow-clip', className)}
    >
      {children}
    </m.div>
  );
}

/** Content that grows in from nothing while `open` and shrinks away when not; it needs a MotionProvider above it. */
export default function Collapse({
  open,
  className,
  children,
}: {
  open: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {open && <Fold className={className}>{children}</Fold>}
    </AnimatePresence>
  );
}
