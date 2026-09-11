"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { SplitReveal } from "@/components/SplitReveal";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/content";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const blobX = useSpring(x, { stiffness: 60, damping: 20 });
  const blobY = useSpring(y, { stiffness: 60, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={handleMouseMove}
      className="scene-light bg-dot-grid relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 lg:px-12"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] rounded-full bg-accent/25 blur-[90px]"
        style={{ x: blobX, y: blobY, translateX: "-50%", translateY: "-50%" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="mb-6 font-label text-xs tracking-[0.3em] text-ink-soft">
            {site.hero.role.toUpperCase()} — {site.hero.location.toUpperCase()}
          </p>
        </Reveal>

        <SplitReveal
          as="h1"
          text={site.hero.name}
          accentLastWord
          className="text-balance font-display text-[15vw] leading-[0.9] font-medium tracking-tight text-ink lg:text-[8vw]"
          delay={0.1}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
          <Reveal delay={0.5}>
            <p className="max-w-xl text-balance font-display text-2xl leading-snug text-ink lg:text-3xl">
              {site.hero.statement}
            </p>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="flex flex-col gap-3 font-label text-xs tracking-widest text-ink-soft">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {site.hero.availability}
              </span>
              <a href="#work" data-cursor-hover className="underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent">
                SEE THE WORK ↓
              </a>
              <a
                href={site.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                {site.resume.label.toUpperCase()} ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.9} className="absolute bottom-8 left-6 z-10 lg:left-12">
        <a
          href="#about"
          data-cursor-hover
          className="flex items-center gap-3 font-label text-xs tracking-widest text-ink-soft transition-colors hover:text-accent"
        >
          <span className="h-8 w-px bg-ink/20" aria-hidden="true" />
          SCROLL
        </a>
      </Reveal>
    </section>
  );
}
