import type { CSSProperties } from "react";

/**
 * Single source of truth for motion.
 *
 * JS animations (Framer Motion) import these values directly. CSS animations read the same
 * numbers through the custom properties in `motionVars`, which layout.tsx sets once on <html>.
 * Change a number here and both sides follow.
 */

type Bezier = [number, number, number, number];

/** Cubic-bezier control points. */
export const ease: { out: Bezier; inOut: Bezier } = {
  /** Expo-out: fast start, long settle. Every entrance uses this. */
  out: [0.16, 1, 0.3, 1],
  /** For things that travel from A to B while staying on screen. */
  inOut: [0.65, 0, 0.35, 1],
};

/** Seconds. */
export const duration = {
  fast: 0.2,
  base: 0.45,
  slow: 0.7,
  hero: 0.9,
} as const;

/** Seconds between siblings. */
export const stagger = {
  tight: 0.045,
  base: 0.07,
  loose: 0.12,
} as const;

export const spring = {
  /** Magnetic buttons: quick to follow, settles without wobble. */
  magnetic: { stiffness: 200, damping: 18, mass: 0.4 },
  /** Cursor-following preview: slightly heavier so it trails. */
  follow: { stiffness: 180, damping: 24, mass: 0.6 },
} as const;

export const transition = {
  fast: { duration: duration.fast, ease: ease.out },
  base: { duration: duration.base, ease: ease.out },
  slow: { duration: duration.slow, ease: ease.out },
};

const bezier = (points: readonly number[]) => `cubic-bezier(${points.join(", ")})`;
const ms = (seconds: number) => `${Math.round(seconds * 1000)}ms`;

/** The same tokens as CSS custom properties, for globals.css. */
export const motionVars = {
  "--ease-out-expo": bezier(ease.out),
  "--ease-in-out": bezier(ease.inOut),
  "--dur-fast": ms(duration.fast),
  "--dur-base": ms(duration.base),
  "--dur-slow": ms(duration.slow),
  "--dur-hero": ms(duration.hero),
  "--stagger-tight": ms(stagger.tight),
  "--stagger-base": ms(stagger.base),
  "--stagger-loose": ms(stagger.loose),
} as CSSProperties;
