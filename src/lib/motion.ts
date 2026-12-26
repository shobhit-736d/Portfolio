import type { Transition } from 'framer-motion';

/** Restrained editorial easing curve — calm settle, no bounce. */
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SECTION_TRANSITION: Transition = {
  duration: 0.55,
  ease: EDITORIAL_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px -36px 0px',
};
