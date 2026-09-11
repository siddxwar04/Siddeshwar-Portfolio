import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { site } from "@/data/content";

export function About() {
  return (
    <section id="about" className="scene-light border-t border-ink/10 px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent">01 — ABOUT</p>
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
            <div className="flex h-full flex-col justify-between gap-8 border border-ink/10 bg-bg-alt p-8">
              <p className="font-label text-xs tracking-[0.2em] text-ink-soft">
                HOW I WORK
              </p>
              <ul className="space-y-4">
                {site.about.traits.map((trait, i) => (
                  <li key={trait} className="flex items-baseline gap-4 font-display text-2xl">
                    <span className="font-label text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {trait}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-20 border-t border-ink/10 py-6">
        <Marquee>
          {site.about.traits.map((trait) => (
            <span
              key={trait}
              className="mx-6 flex items-center gap-6 font-display text-3xl text-ink/25 lg:text-4xl"
            >
              {trait}
              <span className="h-2 w-2 rounded-full bg-accent/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
