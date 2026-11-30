import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `Page not found — ${site.hero.fullName}`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="scene-light bg-dot-grid flex min-h-svh flex-col justify-end px-6 pt-32 pb-12 lg:px-12 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="font-label text-xs tracking-[0.25em] text-ink-soft">404 — NOT FOUND</p>
        <h1 className="mt-6 font-display text-[clamp(3.25rem,14vw,9rem)] leading-[0.9] font-medium tracking-[-0.03em] text-ink">
          Nothing here<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-xl font-display text-2xl leading-snug text-ink">
          This address doesn&apos;t match a page on this site. The work, resume and contact details are
          all on the home page.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 font-label text-xs tracking-[0.2em]">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-bg transition-colors hover:bg-accent hover:text-ink"
          >
            BACK TO THE HOME PAGE
          </Link>
          <a
            href={`mailto:${site.contact.email}`}
            className="inline-flex min-h-11 items-center rounded-full border border-ink/30 px-6 text-ink transition-colors hover:border-ink"
          >
            EMAIL ME
          </a>
        </div>
      </div>
    </main>
  );
}
