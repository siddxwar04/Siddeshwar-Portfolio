import { Reveal } from "@/components/Reveal";
import { sectionLabel, site } from "@/data/content";

/**
 * Skills by how well I know them, not by category. The "Strong" tier has to name where
 * each skill was used; the other tiers are plain lists.
 */
export function Skills() {
  return (
    <section id="skills" className="scene-alt border-t border-ink/10 px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent-ink">{sectionLabel("#skills")}</p>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-4xl leading-tight font-medium tracking-tight lg:text-6xl">
            What I work with.
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-ink/15">
          {site.skills.map((tier, i) => {
            const detailed = tier.items.every((item) => item.proof);
            return (
              <Reveal key={tier.label} delay={i * 0.06}>
                <div className="grid gap-6 border-b border-ink/15 py-8 sm:grid-cols-[13rem_1fr] sm:gap-10">
                  <div>
                    <h3 className="font-label text-xs tracking-[0.2em] text-ink">
                      {tier.label.toUpperCase()}
                    </h3>
                    <p className="mt-2 max-w-[22ch] text-sm leading-relaxed text-ink-soft">
                      {tier.meaning}
                    </p>
                  </div>

                  {detailed ? (
                    <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                      {tier.items.map((item) => (
                        <li key={item.name}>
                          <p className="font-display text-xl leading-tight font-medium tracking-tight text-ink lg:text-2xl">
                            {item.name}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.proof}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="flex flex-wrap gap-x-5 gap-y-2">
                      {tier.items.map((item) => (
                        <li
                          key={item.name}
                          className="font-display text-lg font-medium tracking-tight text-ink lg:text-xl"
                        >
                          {item.name}
                          {item.proof && (
                            <span className="ml-2 font-body text-sm font-normal tracking-normal text-ink-soft">
                              {item.proof}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
