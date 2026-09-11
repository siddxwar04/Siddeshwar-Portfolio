"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const COPIES = 3;
const LOOP_SECONDS = 26;
const TRANSITION =
  "color 480ms cubic-bezier(0.16, 1, 0.3, 1), background-color 480ms cubic-bezier(0.16, 1, 0.3, 1), border-color 480ms cubic-bezier(0.16, 1, 0.3, 1)";

export function CenteredMarquee({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const loopWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const activeRef = useRef(-1);

  const sequence = Array.from({ length: COPIES }, () => items).flat();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      loopWidthRef.current = track.scrollWidth / COPIES;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (reduceMotion) return;

    let frame = 0;
    let last = performance.now();

    const applyHighlight = (wrapped: boolean) => {
      const container = containerRef.current;
      if (!container) return;

      const center = container.getBoundingClientRect().left + container.clientWidth / 2;
      let best = -1;
      let bestDist = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((node, index) => {
        if (!node) return;
        const box = node.getBoundingClientRect();
        const dist = Math.abs(box.left + box.width / 2 - center);
        const coversCenter = box.left <= center && box.right >= center;
        if (coversCenter && dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });

      if (best === activeRef.current && !wrapped) return;

      itemRefs.current.forEach((node, index) => {
        if (!node) return;
        if (wrapped) node.style.transition = "none";
        const next = index === best ? "true" : "false";
        if (node.dataset.active !== next) node.dataset.active = next;
      });

      if (wrapped) {
        void container.offsetWidth;
        itemRefs.current.forEach((node) => {
          if (node) node.style.transition = TRANSITION;
        });
      }

      activeRef.current = best;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.048);
      last = now;
      let wrapped = false;
      const track = trackRef.current;
      const loopWidth = loopWidthRef.current;

      if (track && loopWidth > 0 && !pausedRef.current && document.visibilityState === "visible") {
        let next = offsetRef.current - (loopWidth / LOOP_SECONDS) * dt;
        if (next <= -loopWidth) {
          next += loopWidth;
          wrapped = true;
        }
        offsetRef.current = next;
        track.style.transform = `translate3d(${next}px, 0, 0)`;
      }

      applyHighlight(wrapped);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, items]);

  if (reduceMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-8 px-6">
        {items.map((trait) => (
          <span key={trait} className="flex items-center gap-6 font-display text-3xl text-ink/25 lg:text-4xl">
            {trait}
            <span className="h-2 w-2 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="overflow-hidden py-4"
      data-centered-marquee="true"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      aria-hidden="true"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {sequence.map((trait, index) => (
          <div
            key={`${trait}-${index}`}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            data-active="false"
            className="mx-4 flex items-center gap-6 border border-transparent px-5 py-3 font-display text-3xl whitespace-nowrap text-ink/25 lg:mx-6 lg:text-4xl data-[active=true]:border-ink/15 data-[active=true]:bg-bg-alt data-[active=true]:text-ink"
            style={{ transition: TRANSITION }}
          >
            {trait}
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
