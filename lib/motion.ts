import type { Transition, Variants } from "motion/react";

/* ============================================================================
 * KVMSLabs animation design system
 *
 * One vocabulary for the whole site, so motion reads as a single hand. Four
 * named curves, four named springs, and a small set of variants. Sections pick
 * from these rather than inventing timings.
 *
 * Rule of thumb used throughout:
 *   - entrances   -> `ease.out` (quick start, long settle)
 *   - exits       -> `ease.in`
 *   - anything a
 *     person drives -> a spring, never a duration
 * ========================================================================== */

export const ease = {
  /** Entrances. Quick start, long settle. */
  out: [0.16, 1, 0.3, 1],
  /** Exits. */
  in: [0.7, 0, 0.84, 0],
  /** Crossfades and swaps. */
  inOut: [0.65, 0, 0.35, 1],
  /** A little overshoot for things that "arrive". */
  back: [0.34, 1.4, 0.64, 1],
} as const;

export const spring = {
  /** Pointer parallax, cursor followers. Loose, never jittery. */
  pointer: { stiffness: 120, damping: 24, mass: 0.6 },
  /** Hover and press feedback. */
  snappy: { stiffness: 420, damping: 32, mass: 0.7 },
  /** Panels and layout moves. */
  soft: { stiffness: 220, damping: 30, mass: 0.9 },
  /** Scroll-linked values that must not lag badly. */
  scroll: { stiffness: 180, damping: 36, mass: 0.5 },
} as const satisfies Record<string, { stiffness: number; damping: number; mass: number }>;

export const duration = {
  quick: 0.32,
  base: 0.6,
  slow: 0.95,
  cinematic: 1.3,
} as const;

/** Standard entrance transition. */
export const enter: Transition = {
  duration: duration.slow,
  ease: ease.out,
};

/** Only animate once, and only when meaningfully on screen. */
export const inViewOnce = { once: true, amount: 0.2 } as const;

/* --- Variants ------------------------------------------------------------ */

/** Parent that releases its children in sequence. */
export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: gap, delayChildren: delay },
  },
});

/** Rise and fade. The workhorse child variant. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: enter },
};

/** Lifts out from behind a mask. Pair with an `overflow-hidden` parent. */
export const lift: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: duration.cinematic, ease: ease.out } },
};

/** Comes forward out of depth — for visuals, not text. */
export const emerge: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: "blur(10px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: duration.cinematic, ease: ease.out },
  },
};

/** Wipes in from the leading edge. For rules, underlines, dividers. */
export const wipe: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: duration.slow, ease: ease.out } },
};

/** Draws an SVG path. */
export const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: duration.cinematic, ease: ease.out, delay: i * 0.05 },
      opacity: { duration: duration.quick, delay: i * 0.05 },
    },
  }),
};

/* --- Gestures ------------------------------------------------------------ */

export const pressable = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: spring.snappy,
} as const;
