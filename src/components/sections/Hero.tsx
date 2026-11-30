import type { CSSProperties } from "react";
import { RollNumber } from "@/components/RollNumber";
import { site } from "@/data/content";

/**
 * Packets on the dot grid. `c`/`r` are the starting column and row, `dx`/`dy` how many
 * cells each one travels (across, then down or up), `t` its loop in seconds and `d` its
 * start delay. Fixed values, so server and client render the same thing. The first three
 * start inside the leftmost 12 columns, which is all a phone shows.
 */
const packets = [
  { c: 2, r: 3, dx: 6, dy: 4, t: 7, d: 0.6 },
  { c: 10, r: 10, dx: -6, dy: -5, t: 8, d: 3.2 },
  { c: 4, r: 19, dx: 5, dy: 6, t: 9, d: 5.5 },
  { c: 18, r: 5, dx: 8, dy: 6, t: 8, d: 1.6 },
  { c: 31, r: 11, dx: -7, dy: -6, t: 9, d: 4.1 },
  { c: 38, r: 4, dx: 7, dy: 8, t: 10, d: 2.4 },
  { c: 46, r: 13, dx: -6, dy: 5, t: 8, d: 6.6 },
  { c: 24, r: 17, dx: 6, dy: -7, t: 9, d: 7.8 },
  // Only wide monitors reach these columns.
  { c: 60, r: 7, dx: -7, dy: 6, t: 9, d: 3.8 },
  { c: 78, r: 14, dx: 6, dy: -6, t: 10, d: 1.2 },
];

/** Position in the entrance sequence; globals.css multiplies it by the stagger. */
const enter = (step: number) => ({ "--enter": step }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="hero"
      className="scene-light relative flex min-h-[min(100svh,56rem)] flex-col justify-end overflow-hidden px-6 pt-32 pb-12 lg:px-12 lg:pb-16"
    >
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0">
        {packets.map((p, i) => (
          <span
            key={i}
            className="packet"
            style={
              {
                "--c": p.c,
                "--r": p.r,
                "--dx": p.dx,
                "--dy": p.dy,
                "--t": `${p.t}s`,
                "--d": `${p.d}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <div
          className="enter flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-label text-xs tracking-[0.25em] text-ink-soft"
          style={enter(0)}
        >
          <p>
            {[site.hero.role, site.hero.cohort, site.hero.location].join(" — ").toUpperCase()}
          </p>
          <p className="flex items-center gap-2 tracking-[0.15em]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {site.hero.availability}
          </p>
        </div>

        <h1 className="mt-6 font-display text-[clamp(3.25rem,16.5vw,11rem)] leading-[0.85] font-medium tracking-[-0.03em] text-ink">
          <span className="hero-name-mask">
            <span className="hero-name-rise">
              {site.hero.name}
              <span className="hero-dot text-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <p
            className="enter max-w-2xl text-balance font-display text-2xl leading-snug text-ink lg:text-[2rem]"
            style={enter(1)}
          >
            {site.hero.statement}
          </p>
          <div
            className="enter flex flex-wrap gap-3 font-label text-xs tracking-[0.2em] lg:justify-end"
            style={enter(2)}
          >
            <a
              href="#work"
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 sm:px-6 text-bg transition-colors hover:bg-accent hover:text-ink"
            >
              SEE THE WORK ↓
            </a>
            <a
              href={site.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-ink/30 px-5 sm:px-6 text-ink transition-colors hover:border-ink"
            >
              RESUME ↗
            </a>
          </div>
        </div>

        <dl
          className="enter mt-14 grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4"
          style={enter(3)}
        >
          {site.hero.metrics.map((m, i) => (
            <div
              key={m.label}
              className={`flex flex-col gap-2 pt-5 pr-4 pb-2 ${
                i % 2 === 1 ? "pl-4 border-l border-ink/10" : ""
              } ${i >= 2 ? "mt-4 lg:mt-0" : ""} ${i === 2 ? "lg:pl-4 lg:border-l lg:border-ink/10" : ""}`}
            >
              <dt className="font-label text-[11px] leading-relaxed tracking-[0.12em] text-ink-soft">
                {m.label}
              </dt>
              <dd className="order-first font-display text-4xl leading-none font-medium tracking-tight text-ink lg:text-5xl">
                <RollNumber value={m.value} delayMs={200 + i * 60} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
