"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SplitReveal } from "@/components/SplitReveal";
import { nav, sectionLabel, site } from "@/data/content";

const links = [
  ...site.socials.filter((s) => s.label === "LinkedIn" || s.label === "GitHub"),
  { label: site.resume.label, href: site.resume.href },
  ...site.socials.filter((s) => s.label !== "LinkedIn" && s.label !== "GitHub"),
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the email is still a working mailto link.
    }
  }

  return (
    <section id="contact" className="scene-dark bg-dot-grid-dark px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent">{sectionLabel("#contact")}</p>
        </Reveal>

        <SplitReveal
          as="h2"
          text={site.contact.heading}
          className="mt-6 max-w-4xl text-balance font-display text-5xl leading-[0.95] font-medium tracking-tight lg:text-8xl"
          delay={0.05}
        />
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bg/75">{site.contact.subheading}</p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-bg/15 py-8">
            <a
              href={`mailto:${site.contact.email}`}
              className="group inline-flex items-baseline gap-2 py-2 font-display text-[clamp(1.35rem,6.2vw,3rem)] font-medium tracking-tight whitespace-nowrap text-bg transition-colors hover:text-accent sm:gap-3"
            >
              {site.contact.email}
              <span
                aria-hidden="true"
                className="text-[0.8em] text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="min-h-11 rounded-full border border-bg/30 px-5 font-label text-xs tracking-widest text-bg/80 transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? "COPIED ✓" : "COPY EMAIL"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3" aria-label="Elsewhere">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-label text-sm tracking-[0.15em] text-bg underline decoration-bg/30 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
                >
                  {link.label.toUpperCase()} ↗
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <dl className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <dt className="font-label text-xs tracking-[0.2em] text-bg/60">LOCATION</dt>
            <dd className="mt-2 text-bg/85">{site.contact.location}</dd>
          </div>
          <div>
            <dt className="font-label text-xs tracking-[0.2em] text-bg/60">GRADUATING</dt>
            <dd className="mt-2 text-bg/85">{site.contact.education}</dd>
          </div>
          <div>
            <dt className="font-label text-xs tracking-[0.2em] text-bg/60">AVAILABILITY</dt>
            <dd className="mt-2 flex items-center gap-2 text-bg/85">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {site.contact.availability}
            </dd>
          </div>
        </dl>

        <a
          href="#hero"
          className="group mt-16 flex items-center justify-between bg-accent px-6 py-5 text-ink transition-colors hover:bg-bg sm:px-8"
        >
          <span className="font-display text-2xl font-medium tracking-tight sm:text-4xl">Back to top</span>
          <span
            className="font-label text-sm tracking-widest transition-transform duration-300 group-hover:-translate-y-1"
            aria-hidden="true"
          >
            ↑
          </span>
        </a>

        <footer className="mt-8 flex flex-col gap-4 font-label text-[11px] tracking-widest text-bg/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.hero.fullName}. Designed and built from scratch.
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-accent">
                {item.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </section>
  );
}
