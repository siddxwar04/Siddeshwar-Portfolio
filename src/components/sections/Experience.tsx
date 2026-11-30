import { Reveal } from "@/components/Reveal";
import { sectionLabel, site } from "@/data/content";

export function Experience() {
  return (
    <section
      id="experience"
      className="scene-dark bg-dot-grid-dark border-t border-bg/10 px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-label text-xs tracking-[0.3em] text-accent">{sectionLabel("#experience")}</h2>
        </Reveal>

        <div className="mt-8 space-y-16">
          {site.experience.map((job) => (
            <article
              key={job.company}
              className="grid gap-10 border-t border-bg/15 pt-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
            >
              <Reveal>
                <h3 className="text-balance font-display text-4xl leading-[1.05] font-medium tracking-tight lg:text-5xl">
                  {job.company}
                </h3>
                <p className="mt-4 font-label text-xs tracking-widest text-bg/65">
                  {job.role}
                </p>
                <p className="mt-2 font-label text-xs tracking-widest text-bg/65">
                  {job.dates} — {job.location}
                </p>
                <p className="mt-5 max-w-md text-base leading-relaxed text-bg/80">{job.product}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                  {job.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-bg/15 px-2.5 py-1 font-label text-[11px] tracking-wide text-bg/60"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {job.links && (
                  <ul className="mt-5 flex flex-wrap gap-x-5" aria-label="Merged pull requests">
                    {job.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center font-label text-xs tracking-widest text-bg/80 underline decoration-bg/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {link.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>

              <ul className="space-y-5">
                {job.bullets.map((bullet, i) => (
                  <li key={bullet}>
                    <Reveal delay={0.06 * (i + 1)}>
                      <p className="flex gap-4 text-base leading-relaxed text-bg/80 lg:text-lg">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {bullet}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
