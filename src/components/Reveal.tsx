"use client";

import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/lib/useReveal";

interface RevealProps {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Fade-and-rise on scroll. The markup is identical on server and client, and the hidden
 * state lives in CSS behind `scripting: enabled` and `prefers-reduced-motion: no-preference`,
 * so content is never invisible without JS or for reduced-motion users.
 */
export function Reveal({ children, delay = 0, className, y }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={clsx("reveal", className)}
      style={
        {
          "--reveal-delay": `${Math.round(delay * 1000)}ms`,
          ...(y === undefined ? null : { "--reveal-y": `${y}px` }),
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
