import { Reveal } from "@/components/Reveal";
import { ProjectIndex } from "@/components/sections/ProjectIndex";
import { sectionLabel, site } from "@/data/content";

export function Projects() {
  return (
    <section id="work" className="scene-dark bg-dot-grid-dark px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-label text-xs tracking-[0.3em] text-accent">{sectionLabel("#work")}</p>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-4xl leading-tight font-medium tracking-tight lg:text-6xl">
            Work I can walk you through.
          </h2>
        </Reveal>

        <div className="mt-16">
          <ProjectIndex projects={site.projects} />
        </div>
      </div>
    </section>
  );
}
