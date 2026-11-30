import Image from "next/image";
import type { Project } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { CauseLineFlow } from "@/components/diagrams/CauseLineFlow";
import { RaceDemo } from "@/components/diagrams/RaceDemo";
import { DemoPlayer } from "@/components/sections/DemoPlayer";
import { stagger } from "@/lib/motion";

const heading = "font-label text-xs tracking-[0.2em] text-accent";
const body = "mt-3 max-w-[68ch] text-base leading-relaxed text-bg/80";

/** Thumbnail columns from the lg breakpoint up, by number of screenshots. */
const GALLERY_COLUMNS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

/**
 * The open case study, proof first: the animated explainer, the demo, then the reasoning,
 * with screenshots last. It appears at full height straight away and its blocks fade up in
 * sequence (`.stagger-in`, transform and opacity only). Animating the height of a panel
 * this tall would force layout on every frame.
 */
export function ProjectDetail({ project, panelId }: { project: Project; panelId: string }) {
  const gallery = project.gallery ?? [];

  return (
    <div id={panelId} role="region" aria-label={`${project.title} case study`}>
      <div className="stagger-in grid gap-x-10 gap-y-10 border-t border-bg/15 py-8 sm:grid-cols-2">
        {project.diagram === "race" && <RaceDemo />}
        {project.diagram === "flow" && <CauseLineFlow />}
        {project.demo && <DemoPlayer demo={project.demo} title={project.title} />}
        <div
          className={`grid content-start gap-10 sm:col-span-2 sm:grid-cols-2 ${
            project.demo ? "lg:col-span-1 lg:grid-cols-1" : ""
          }`}
        >
          <div>
            <h4 className={heading}>PROBLEM</h4>
            <p className={body}>{project.problem}</p>
          </div>
          <div>
            <h4 className={heading}>MY ROLE</h4>
            <p className={body}>{project.role}</p>
          </div>
        </div>
        <div className="sm:col-span-2">
          <h4 className={heading}>KEY DECISIONS</h4>
          <ul className="mt-5 grid gap-x-10 gap-y-7 lg:grid-cols-2">
            {project.decisions.map((decision) => (
              <li key={decision.title} className="border-t border-bg/15 pt-4">
                <p className="font-display text-xl leading-tight font-medium tracking-tight text-bg">
                  {decision.title}
                </p>
                <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-bg/80">
                  {decision.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={heading}>TRADE-OFFS</h4>
          <p className={body}>{project.tradeoffs}</p>
        </div>
        <div>
          <h4 className={heading}>OUTCOME</h4>
          <p className={body}>{project.outcome}</p>
        </div>
        {gallery.length > 0 && (
          <div className="sm:col-span-2">
            <h4 className={heading}>SCREENS</h4>
            {/* Thumbnails, each opening the full-size screenshot: evidence, not the main event. */}
            <div className={`mt-4 grid grid-cols-2 gap-3 ${GALLERY_COLUMNS[gallery.length] ?? ""}`}>
              {gallery.map((shot, i) => (
                <Reveal
                  key={shot.src}
                  delay={i * stagger.base}
                  className="reveal-img relative aspect-video overflow-hidden border border-bg/15 bg-bg/5"
                >
                  <a
                    href={shot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${shot.alt} (opens full size)`}
                    className="absolute inset-0"
                  >
                    <Image
                      src={shot.src}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 46vw, 380px"
                      className="object-cover object-top brightness-[0.88] transition-[filter] duration-300 hover:brightness-100"
                    />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
