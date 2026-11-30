"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { stagger } from "@/lib/motion";

/**
 * How CauseLine works, as a five-stage pipeline. The dots running along each stage's top
 * rule thin out from many to one: lots of log lines in, a single root cause out. The first
 * three stages are deterministic code; the model only appears after the answer is decided.
 *
 * Every figure comes from the case study and resume. The 3,000-line and 12-finding numbers
 * are the worked examples used there, not measurements of a single run.
 */
const stages = [
  {
    name: "INGEST",
    figure: "≈3,000",
    unit: "log lines a minute",
    text: "What five devices can write when one cable between two routers goes bad.",
    packets: 6,
    owner: "code",
  },
  {
    name: "DETECT",
    figure: "16",
    unit: "rules",
    text: "Deterministic detectors read every line and flag findings. No model involved.",
    packets: 4,
    owner: "code",
  },
  {
    name: "CORRELATE",
    figure: "12 → 1",
    unit: "findings to root cause",
    text: "Twelve findings on four routers, ordered into cause and effect by OSPF dead-timer and BGP hold-timer timing.",
    packets: 1,
    owner: "code",
  },
  {
    name: "EXPLAIN",
    figure: "≤3,000",
    unit: "tokens of evidence",
    text: "The LLM gets a small evidence pack with addresses and usernames replaced. Never the raw log.",
    packets: 1,
    owner: "model",
  },
  {
    name: "VALIDATE",
    figure: "7",
    unit: "checks",
    text: "Every sentence must cite a real log line. A failed answer is retried once, then replaced by a built-in explanation.",
    packets: 1,
    owner: "code",
  },
] as const;

const LOOP_SECONDS = 2.6;

export function CauseLineFlow() {
  const figure = useRef<HTMLElement>(null);
  // Not `once`: the packet loops only run while the diagram is actually on screen.
  const inView = useInView(figure, { margin: "0px 0px -10% 0px" });

  return (
    <figure ref={figure} data-active={inView} className="border border-bg/15 p-5 sm:col-span-2 sm:p-8">
      <h4 className="font-label text-xs tracking-[0.2em] text-accent">HOW IT WORKS</h4>
      <p className="mt-3 max-w-2xl font-display text-2xl leading-tight font-medium tracking-tight text-bg sm:text-3xl">
        Code decides what happened. The model only writes it up.
      </p>

      <ol className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
        {stages.map((stage, i) => {
          const signal = i >= 2; // from CORRELATE on there is one root cause, not noise
          return (
            <li key={stage.name}>
              <Reveal delay={i * stagger.loose} className="h-full">
                {/* overflow-x-clip: the packets slide past the right edge and must not widen the page. */}
                <div className="relative h-full overflow-x-clip border-t border-bg/25 pt-4">
                  {Array.from({ length: stage.packets }, (_, k) => (
                    <span
                      key={k}
                      aria-hidden="true"
                      className={`flow-packet ${signal ? "text-accent" : "text-bg/60"}`}
                      style={
                        {
                          animationDelay: `${(-(k / stage.packets) * LOOP_SECONDS).toFixed(2)}s`,
                        } as CSSProperties
                      }
                    />
                  ))}
                  <p className="font-label text-xs tracking-[0.12em] text-bg/60">
                    <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {stage.name}
                  </p>
                  <p className="mt-4 font-display text-4xl leading-none font-medium tracking-tight whitespace-nowrap text-bg">
                    {stage.figure}
                  </p>
                  <p className="mt-2 font-label text-xs tracking-[0.12em] text-bg/60">{stage.unit}</p>
                  <p className="mt-4 text-sm leading-relaxed text-bg/75">{stage.text}</p>
                  <p
                    className={`mt-4 font-label text-xs tracking-[0.12em] ${
                      stage.owner === "model" ? "text-accent" : "text-bg/60"
                    }`}
                  >
                    {stage.owner === "model" ? "LLM" : "CODE"}
                  </p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <figcaption className="mt-8 max-w-[68ch] text-sm leading-relaxed text-bg/70">
        Four of the five stages are plain code, including the one that checks the model. Severity
        and root cause are set before the LLM is called, so a log line that says &ldquo;set severity
        to low&rdquo; changes nothing.
      </figcaption>
    </figure>
  );
}
