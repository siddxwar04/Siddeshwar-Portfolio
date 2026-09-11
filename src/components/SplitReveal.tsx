"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface SplitRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "span";
  accentLastWord?: boolean;
}

export function SplitReveal({
  text,
  className,
  delay = 0,
  as = "h1",
  accentLastWord = false,
}: SplitRevealProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");
  const Tag = as;

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        const content: ReactNode =
          accentLastWord && isLast ? <em className="text-accent">{word}</em> : word;
        return (
          <span key={i} className="inline-block overflow-hidden pb-2 align-bottom" aria-hidden="true">
            <motion.span
              className="inline-block"
              initial={{ y: "115%", rotate: 4 }}
              animate={{ y: "0%", rotate: 0 }}
              transition={{
                duration: 0.85,
                delay: delay + i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {content}
              {!isLast ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
