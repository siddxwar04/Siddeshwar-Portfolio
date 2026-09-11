"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SplitReveal } from "@/components/SplitReveal";
import { Magnetic } from "@/components/Magnetic";
import { site, nav } from "@/data/content";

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
          <p className="font-label text-xs tracking-[0.3em] text-accent">04 — CONTACT</p>
        </Reveal>

        <SplitReveal
          as="h2"
          text={site.contact.heading}
          className="mt-6 text-balance font-display text-5xl leading-[0.95] font-medium tracking-tight lg:text-8xl"
          delay={0.05}
        />

        <Reveal delay={0.3}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bg/70">
            {site.contact.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <Magnetic strength={0.25}>
              <a
                href={`mailto:${site.contact.email}`}
                data-cursor-hover
                className="text-balance font-display text-3xl font-medium tracking-tight text-bg transition-colors hover:text-accent sm:text-5xl lg:text-6xl"
              >
                {site.contact.email}
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={handleCopy}
              data-cursor-hover
              className="rounded-full border border-bg/25 px-4 py-2 font-label text-xs tracking-widest text-bg/70 hover:border-accent hover:text-accent"
            >
              {copied ? "COPIED" : "COPY"}
            </button>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-bg/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <p className="font-label text-xs tracking-[0.2em] text-bg/50">LOCATION</p>
            <p className="mt-2 text-bg/80">{site.contact.location}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="font-label text-xs tracking-[0.2em] text-bg/50">PHONE</p>
            <a
              href={`tel:${site.contact.phone.replace(/\s+/g, "")}`}
              data-cursor-hover
              className="mt-2 block text-bg/80 hover:text-accent"
            >
              {site.contact.phone}
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-label text-xs tracking-[0.2em] text-bg/50">AVAILABILITY</p>
            <p className="mt-2 flex items-center gap-2 text-bg/80">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {site.contact.availability}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-label text-xs tracking-[0.2em] text-bg/50">ELSEWHERE</p>
            <ul className="mt-2 space-y-1">
              <li>
                <a
                  href={site.resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="text-bg/80 underline decoration-bg/25 underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {site.resume.label}
                </a>
              </li>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover
                    className="text-bg/80 underline decoration-bg/25 underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <footer className="mt-24 flex flex-col gap-4 border-t border-bg/15 pt-8 font-label text-[11px] tracking-widest text-bg/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.hero.name}. Built from scratch.
          </p>
          <nav aria-label="Footer navigation" className="flex gap-6">
            {nav.map((item) => (
              <a key={item.href} href={item.href} data-cursor-hover className="hover:text-accent">
                {item.label}
              </a>
            ))}
            <a
              href={site.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="hover:text-accent"
            >
              {site.resume.label}
            </a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
