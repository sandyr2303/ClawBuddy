// ── Shared Framer Motion animation variants ──────────────────

/** Fade up — for individual items */
export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

/** Slide in from left — for list items */
export const slideInLeft = {
  hidden: { opacity: 0, x: -24 },
  show: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.35, ease: 'easeOut' },
  }),
};

/** Stagger container — wrap a list of fadeUp children */
export const staggerContainer = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08 } },
};

/** Slower stagger — for larger/heavier cards */
export const staggerSlow = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12 } },
};
