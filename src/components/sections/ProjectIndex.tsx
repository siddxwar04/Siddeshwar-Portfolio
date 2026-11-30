"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { ProjectPoster } from "@/components/sections/ProjectPoster";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import type { Project } from "@/data/content";
import { spring, transition } from "@/lib/motion";

const rowId = (projectId: string) => `project-${projectId}`;

const DESKTOP = "(min-width: 1024px)";
function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Columns for the proof strip from the sm breakpoint up, by number of items. */
const PROOF_COLUMNS: Record<number, string> = {
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // `undefined` means the visitor hasn't picked yet. Until they do, the first case study is
  // open on desktop and everything is closed on phones, where an open panel would push the
  // other projects several screens down. The server renders everything closed, so a phone
  // never downloads or hydrates a panel it won't show; desktop opens it right after load,
  // below the first screen.
  const [choice, setChoice] = useState<string | null | undefined>(undefined);
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  const untouched = choice === undefined;
  const openId = untouched ? (isDesktop ? (projects[0]?.id ?? null) : null) : choice;
  const containerRef = useRef<HTMLDivElement>(null);
  const previewY = useMotionValue(0);
  const springY = useSpring(previewY, spring.follow);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    previewY.set(e.clientY - rect.top);
  }

  // Closing the project above the one just clicked pulls that row up and out of view.
  // Once the new layout is in place, bring it back to the top of the screen.
  function keepRowInView(id: string, always = false) {
    requestAnimationFrame(() => {
      const row = document.getElementById(rowId(id));
      if (!row) return;
      if (always || row.getBoundingClientRect().top < 0) {
        row.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
  }

  function toggle(id: string) {
    const opening = openId !== id;
    setChoice(opening ? id : null);
    if (opening) keepRowInView(id);
  }

  // The command palette opens a case study by name.
  useEffect(() => {
    function onOpen(e: Event) {
      const id = (e as CustomEvent<string>).detail;
      setChoice(id);
      keepRowInView(id, true);
    }
    window.addEventListener("project:open", onOpen);
    return () => window.removeEventListener("project:open", onOpen);
  }, []);

  // The floating preview is for browsing closed projects; an open one already shows its media.
  const hovered = projects.find((p) => p.id === hoveredId && p.id !== openId);

  return (
    <>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredId(null)}
        className="relative"
      >
        <div>
          {projects.map((project) => (
            <ProjectItem
              key={project.id}
              project={project}
              isOpen={openId === project.id}
              onToggle={() => toggle(project.id)}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              isHovered={hoveredId === project.id}
            />
          ))}
        </div>

        <AnimatePresence>
          {hovered && (
            <m.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={transition.fast}
              style={{ top: springY, translateY: "-50%" }}
              className="pointer-events-none absolute right-8 z-10 hidden w-96 aspect-video border border-bg/15 xl:block"
            >
              <ProjectPoster project={hovered} decorative className="h-full w-full" />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

function ProjectItem({
  project,
  isOpen,
  onToggle,
  onHoverStart,
  onHoverEnd,
  isHovered,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  isHovered: boolean;
}) {
  const panelId = useId();
  const lit = isHovered || isOpen;
  const links = [
    ...(project.liveHref ? [{ label: "LIVE", href: project.liveHref }] : []),
    ...(project.repoHref ? [{ label: "REPO", href: project.repoHref }] : []),
    ...(project.proofLinks ?? []),
  ];

  return (
    <div id={rowId(project.id)} className="scroll-mt-6 border-b border-bg/15 py-6 lg:py-8">
      <div onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
      <h3>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-11 w-full flex-col items-start gap-3 text-left sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <span className="flex items-baseline gap-4 sm:gap-6">
          <span
            aria-hidden="true"
            className={`font-label text-sm transition-colors duration-300 ${
              lit ? "text-accent" : "text-bg/60"
            }`}
          >
            {project.index}
          </span>
          <span
            className={`text-balance font-display text-4xl leading-none font-medium transition-[color,transform] duration-500 ease-expo motion-reduce:transition-none lg:text-6xl ${
              lit ? "text-accent" : "text-bg"
            } ${isHovered && !isOpen ? "translate-x-2" : ""}`}
          >
            {project.title}
          </span>
        </span>
        <span aria-hidden="true" className="font-label text-xs tracking-widest text-bg/60">
          {project.year} — {isOpen ? "CLOSE" : "VIEW"}
        </span>
      </button>
      </h3>

      <p className="mt-3 max-w-xl text-base leading-relaxed text-bg/70">{project.tagline}</p>

      {/* Proof before prose: the numbers are visible whether the case study is open or not. */}
      <dl className={`mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 ${PROOF_COLUMNS[project.proof.length] ?? ""}`}>
        {project.proof.map((item) => (
          <div key={item.label} className="flex flex-col gap-2 border-t border-bg/20 pt-3">
            <dt className="font-label text-xs leading-relaxed text-bg/60">{item.label}</dt>
            <dd className="order-first font-display text-3xl leading-none font-medium tracking-tight whitespace-nowrap text-bg lg:text-4xl">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-6" aria-label={`${project.title} links`}>
        {links.map((link) => (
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

      {!isOpen && (
        <div className="mt-4 border border-bg/15 lg:hidden">
          <ProjectPoster project={project} className="aspect-video w-full" />
        </div>
      )}

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded border border-bg/15 px-2.5 py-1 font-label text-[11px] tracking-wide text-bg/60"
          >
            {tech}
          </li>
        ))}
      </ul>

      {isOpen && <ProjectDetail project={project} panelId={panelId} />}
    </div>
  );
}
