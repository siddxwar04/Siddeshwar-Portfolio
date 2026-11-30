"use client";

import clsx from "clsx";
import type { CSSProperties, Ref } from "react";
import { useReveal } from "@/lib/useReveal";

interface SplitRevealProps {
  text: string;
  className?: string;
  /** Seconds. */
  delay?: number;
  as?: "h1" | "h2" | "span";
  accentLastWord?: boolean;
}

/**
 * Word-by-word rise, played when the heading scrolls into view. Screen readers get the
 * sentence once as plain text; the animated words are decorative. Server and client render
 * the same markup, and the motion itself is CSS (`.split` in globals.css).
 */
export function SplitReveal({
  text,
  className,
  delay = 0,
  as: Tag = "h1",
  accentLastWord = false,
}: SplitRevealProps) {
  const ref = useReveal<HTMLElement>();
  const words = text.split(" ");

  return (
    <Tag
      ref={ref as Ref<HTMLHeadingElement>}
      className={clsx("split", className)}
      style={{ "--split-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const isLast = i === words.length - 1;
          return (
            <span key={i}>
              <span className="split-word">
                <span style={{ "--i": i } as CSSProperties}>
                  {accentLastWord && isLast ? <em className="text-accent">{word}</em> : word}
                </span>
              </span>
              {isLast ? "" : " "}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
