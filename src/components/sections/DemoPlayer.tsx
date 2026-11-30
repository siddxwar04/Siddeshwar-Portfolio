"use client";

import { useState } from "react";
import type { Project } from "@/data/content";

type Demo = NonNullable<Project["demo"]>;

export function DemoPlayer({ demo, title }: { demo: Demo; title: string }) {
  const [mode, setMode] = useState<"highlight" | "full">("highlight");
  const active =
    mode === "full" && demo.full
      ? { src: demo.full.src, poster: demo.full.poster, label: `${title} full walkthrough` }
      : { src: demo.src, poster: demo.poster, label: demo.label };

  const options = [
    { id: "highlight" as const, text: "HIGHLIGHT", duration: demo.duration },
    ...(demo.full ? [{ id: "full" as const, text: "FULL WALKTHROUGH", duration: demo.full.duration }] : []),
  ];

  return (
    <figure className="sm:col-span-2 lg:col-span-1">
      <video
        key={active.src}
        src={active.src}
        poster={active.poster}
        aria-label={active.label}
        width={1920}
        height={1080}
        controls
        playsInline
        preload="none"
        className="aspect-video w-full border border-bg/15 bg-ink"
      >
        <a href={active.src}>Download the {title} demo video</a>
      </video>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-label text-xs tracking-[0.2em]">
        {options.length > 1 ? (
          <div role="group" aria-label={`${title} demo length`} className="flex flex-wrap gap-x-6 gap-y-2">
            {options.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setMode(o.id)}
                aria-pressed={mode === o.id}
                className={`inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-accent ${
                  mode === o.id ? "text-accent underline decoration-accent" : "text-bg/65"
                }`}
              >
                {o.text} — {o.duration}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-bg/65">DEMO — {demo.duration}</span>
        )}
        <span className="text-bg/60">WITH SOUND & CAPTIONS</span>
      </figcaption>
    </figure>
  );
}
