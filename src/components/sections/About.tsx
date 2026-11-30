import { Reveal } from "@/components/Reveal";
import { sectionLabel, site } from "@/data/content";

export function About() {
  return (
    <section id="about" className="scene-light border-t border-ink/10 px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent-ink">{sectionLabel("#about")}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-8 max-w-4xl text-balance font-display text-4xl leading-[1.05] font-medium tracking-tight lg:text-6xl">
            {site.about.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="space-y-6">
            {site.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-ink-soft">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="border-t border-ink/15">
              <p className="pt-5 font-label text-xs tracking-[0.2em] text-ink-soft">HOW I WORK</p>
              <ol className="mt-2">
                {site.about.traits.map((trait, i) => (
                  <li
                    key={trait.title}
                    className="grid grid-cols-[2.25rem_1fr] gap-x-2 border-b border-ink/10 py-5 last:border-b-0"
                  >
                    <span className="pt-1.5 font-label text-xs text-accent-ink" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-2xl leading-tight font-medium tracking-tight">
                        {trait.title}
                      </p>
                      <p className="mt-2 text-base leading-relaxed text-ink-soft">{trait.proof}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
