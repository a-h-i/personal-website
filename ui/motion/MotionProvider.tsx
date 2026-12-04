'use client';

import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';

/** Loads Motion's animation features for the `m` components inside, and follows the visitor's reduced-motion setting. */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion='user'>{children}</MotionConfig>
    </LazyMotion>
  );
}
