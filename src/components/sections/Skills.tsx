import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { site } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="scene-light border-t border-ink/10 px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent">03 — SKILLS</p>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-4xl leading-tight font-medium tracking-tight lg:text-6xl">
            Toolkit, roughly ranked by trust
          </h2>
        </Reveal>
      </div>

      <div className="mt-16 space-y-2">
        {site.skills.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05}>
            <div className="border-y border-ink/10 py-4">
              <div className="mb-2 pl-6 font-label text-xs tracking-widest text-ink-soft lg:pl-12">
                {String(i + 1).padStart(2, "0")} / {group.label.toUpperCase()}
              </div>
              <Marquee reverse={i % 2 === 1}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="mx-6 flex items-center gap-6 font-display text-4xl font-medium text-ink transition-colors hover:text-accent lg:text-6xl"
                  >
                    {item}
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                ))}
              </Marquee>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
