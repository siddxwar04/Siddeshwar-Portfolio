"use client";

import { useEffect, useRef } from "react";

/**
 * One IntersectionObserver shared by every reveal on the page. When an element scrolls into
 * view it gets a `data-shown` attribute and is dropped from the observer; the animation
 * itself is CSS (see `.reveal` and `.split` in globals.css).
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  // Tells CSS that JS is alive, which switches off the "show everything after 3s" failsafe.
  document.documentElement.dataset.motion = "on";
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.shown = "";
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -80px 0px" },
  );
  return observer;
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return ref;
}
