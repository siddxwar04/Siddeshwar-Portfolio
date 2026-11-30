"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";

// Framer Motion's animation engine is fetched as its own chunk after the page is interactive.
// Components use the lightweight `m.*` elements; `strict` makes a stray `motion.*` (which
// would pull the whole library back into the main bundle) throw during development.
const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {/* "user": respect the OS reduced-motion setting for every Framer animation. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
