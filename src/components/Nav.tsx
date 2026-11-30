"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import * as m from "framer-motion/m";
import { Magnetic } from "@/components/Magnetic";
import { nav, site } from "@/data/content";
import { stagger, transition } from "@/lib/motion";

const noopSubscribe = () => () => {};
/** True on Apple keyboards, where the palette shortcut is ⌘K rather than Ctrl K. */
function useIsMac() {
  return useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeHref, setActiveHref] = useState(nav[0].href);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const isMac = useIsMac();

  // Slide the header away while reading downward so it never sits on top of text;
  // bring it back as soon as the reader scrolls up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 120) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  // Active section: whichever one crosses a line 45% down the viewport. Also published
  // on <html data-section> so CSS can pause the hero packets once the hero is gone.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActiveHref(`#${entry.target.id}`);
          document.documentElement.dataset.section = entry.target.id;
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const item of nav) {
      const section = document.querySelector(item.href);
      if (section) io.observe(section);
    }
    return () => io.disconnect();
  }, []);

  // While the menu is open: Escape closes it, the page behind doesn't scroll or take
  // focus (it is covered, so tabbing into it would lose the focus ring), and focus
  // starts on the first link.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const main = document.getElementById("main");
    main?.setAttribute("inert", "");
    firstLink.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
    };
  }, [open]);

  const isHidden = hidden && !open;
  const active = nav.find((item) => item.href === activeHref) ?? nav[0];
  const showSection = active.href !== nav[0].href;

  return (
    <>
      {/* Reading progress. scaleX only, so it never touches layout. */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
      />

      <header
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 transition-transform duration-500 ease-expo motion-reduce:transition-none lg:px-12 ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-2 overflow-hidden rounded-full border border-ink/20 bg-bg px-4 py-2 font-label text-[11px] tracking-widest text-ink"
        >
          {site.hero.name.toUpperCase()}
          {showSection && (
            <span aria-hidden="true" className="flex items-center gap-2 text-ink-soft">
              <span>/</span>
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={active.href}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={transition.fast}
                  className="text-ink"
                >
                  <span className="sm:hidden">{active.index}</span>
                  <span className="hidden sm:inline">{active.label.toUpperCase()}</span>
                </m.span>
              </AnimatePresence>
            </span>
          )}
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("palette:open"))}
            aria-keyshortcuts="Control+K Meta+K"
            className="hidden min-h-11 items-center rounded-full border border-ink/20 bg-bg px-4 py-2 font-label text-[11px] tracking-widest text-ink-soft transition-colors hover:border-accent-ink hover:text-accent-ink lg:inline-flex"
          >
            <span className="sr-only">Open command palette, </span>
            {isMac ? "⌘K" : "CTRL K"}
          </button>
          <a
            href={site.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-bg px-4 py-2 font-label text-[11px] tracking-widest text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
          >
            {site.resume.label.toUpperCase()}
          </a>
          <Magnetic strength={0.4}>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 bg-bg font-label text-[11px] tracking-widest text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              {open ? "CLOSE" : "MENU"}
            </button>
          </Magnetic>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.nav
            id="site-nav"
            aria-label="Section navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={transition.base}
            className="fixed inset-0 z-30 flex flex-col justify-center gap-3 bg-ink px-8 lg:px-24"
          >
            {nav.map((item, i) => {
              const isActive = item.href === active.href;
              return (
                <m.a
                  key={item.href}
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition.base, delay: 0.15 + i * stagger.base }}
                  className={`group flex items-baseline gap-6 font-display text-5xl font-medium transition-colors hover:text-accent sm:text-7xl ${
                    isActive ? "text-accent" : "text-bg"
                  }`}
                >
                  <span
                    className={`font-label text-sm font-normal group-hover:text-accent ${
                      isActive ? "text-accent" : "text-bg/60"
                    }`}
                  >
                    {item.index}
                  </span>
                  {item.label}
                </m.a>
              );
            })}
            <div className="absolute bottom-8 left-8 flex flex-col gap-2 font-label text-[11px] tracking-widest text-bg/60 lg:left-24">
              <p>{site.hero.location}</p>
              <a
                href={site.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bg hover:text-accent"
              >
                {site.resume.label.toUpperCase()} ↗
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
