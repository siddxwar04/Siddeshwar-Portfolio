import { Reveal } from "@/components/Reveal";
import { site } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="scene-light border-t border-ink/10 px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent">04 — SKILLS</p>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-4xl leading-tight font-medium tracking-tight lg:text-6xl">
            What I work with.
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-ink/10">
          {site.skills.map((group, i) => (
            <Reveal key={group.label} delay={Math.min(i * 0.04, 0.24)}>
              <div className="grid gap-3 border-b border-ink/10 py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-8">
                <p className="font-label text-xs tracking-[0.2em] text-ink-soft">
                  {group.label.toUpperCase()}
                </p>
                <ul className="flex flex-wrap gap-x-3 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-display text-xl font-medium tracking-tight text-ink lg:text-2xl"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
