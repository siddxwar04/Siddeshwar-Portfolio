"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Magnetic } from "@/components/Magnetic";
import { nav, site } from "@/data/content";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 lg:px-12">
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          className="rounded-full border border-ink/20 bg-bg px-4 py-2 font-label text-[10px] tracking-widest text-ink"
          data-cursor-hover
        >
          {site.hero.name.toUpperCase()}
        </a>

        <div className="flex items-center gap-3">
          <a
            href={site.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="rounded-full border border-ink/20 bg-bg px-4 py-2 font-label text-[10px] tracking-widest text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {site.resume.label.toUpperCase()}
          </a>
          <Magnetic strength={0.4}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              data-cursor-hover
              className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 bg-bg font-label text-[10px] tracking-widest text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {open ? "CLOSE" : "MENU"}
            </button>
          </Magnetic>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-nav"
            aria-label="Section navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-center gap-3 bg-ink px-8 lg:px-24"
          >
            {nav.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                data-cursor-hover
                className="group flex items-baseline gap-6 font-display text-5xl font-medium text-bg transition-colors hover:text-accent sm:text-7xl"
              >
                <span className="font-label text-sm text-bg/40 group-hover:text-accent">
                  {item.index}
                </span>
                {item.label}
              </motion.a>
            ))}
            <div className="absolute bottom-8 left-8 flex flex-col gap-2 font-label text-[11px] tracking-widest text-bg/40 lg:left-24">
              <p>{site.hero.location}</p>
              <a
                href={site.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="text-bg hover:text-accent"
              >
                {site.resume.label.toUpperCase()} ↗
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
