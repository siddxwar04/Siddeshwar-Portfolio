"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ProjectPoster } from "@/components/sections/ProjectPoster";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import type { Project } from "@/data/content";

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(projects[0]?.id ?? null);
  const containerRef = useRef<HTMLDivElement>(null);
  const previewY = useMotionValue(0);
  const springY = useSpring(previewY, { stiffness: 180, damping: 24, mass: 0.6 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    previewY.set(e.clientY - rect.top);
  }

  const hovered = projects.find((p) => p.id === hoveredId);

  return (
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
            onToggle={() => setOpenId(openId === project.id ? null : project.id)}
            onHoverStart={() => setHoveredId(project.id)}
            isHovered={hoveredId === project.id}
          />
        ))}
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ top: springY, translateY: "-50%" }}
            className="pointer-events-none absolute right-8 z-10 hidden w-96 aspect-video border border-bg/15 lg:block"
          >
            <ProjectPoster project={hovered} decorative className="h-full w-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectItem({
  project,
  isOpen,
  onToggle,
  onHoverStart,
  isHovered,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
  onHoverStart: () => void;
  isHovered: boolean;
}) {
  const panelId = useId();

  return (
    <div onMouseEnter={onHoverStart} className="border-b border-bg/15 py-6 lg:py-8">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        data-cursor-hover
        className="flex w-full flex-col items-start gap-3 text-left sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <span className="flex items-baseline gap-4 sm:gap-6">
          <span className="font-label text-sm text-bg/40">{project.index}</span>
          <span
            className={`text-balance font-display text-4xl leading-none font-medium transition-colors lg:text-6xl ${
              isHovered || isOpen ? "text-accent" : "text-bg"
            }`}
          >
            {project.title}
          </span>
        </span>
        <span className="font-label text-xs tracking-widest text-bg/40">
          {project.year} — {isOpen ? "CLOSE" : "VIEW"}
        </span>
      </button>

      <p className="mt-3 max-w-xl text-base leading-relaxed text-bg/60">{project.tagline}</p>
      {!isOpen && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bg/55">{project.outcome}</p>
      )}

      {(project.liveHref || project.repoHref) && (
        <div className="mt-3 flex gap-6">
          {project.liveHref && (
            <a
              href={project.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="font-label text-xs tracking-widest text-bg/70 underline decoration-bg/25 underline-offset-4 hover:text-accent hover:decoration-accent"
            >
              LIVE
            </a>
          )}
          {project.repoHref && (
            <a
              href={project.repoHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="font-label text-xs tracking-widest text-bg/70 underline decoration-bg/25 underline-offset-4 hover:text-accent hover:decoration-accent"
            >
              REPO
            </a>
          )}
        </div>
      )}

      <div className="mt-4 border border-bg/15 lg:hidden">
        <ProjectPoster project={project} className="aspect-video w-full" />
      </div>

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

      <AnimatePresence initial={false}>
        {isOpen && <ProjectDetail project={project} panelId={panelId} />}
      </AnimatePresence>
    </div>
  );
}
