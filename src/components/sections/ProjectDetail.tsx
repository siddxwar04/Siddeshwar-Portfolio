import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/content";
import { DemoPlayer } from "@/components/sections/DemoPlayer";

export function ProjectDetail({ project, panelId }: { project: Project; panelId: string }) {
  return (
    <motion.div
      id={panelId}
      role="region"
      aria-label={`${project.title} case study`}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden"
    >
      <div className="grid gap-8 border-t border-bg/15 py-8 sm:grid-cols-2">
        {project.demo && <DemoPlayer demo={project.demo} title={project.title} />}
        {project.gallery && project.gallery.length > 0 && (
          <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
            {project.gallery.map((shot, i) => (
              <div
                key={shot.src}
                className={`relative aspect-video overflow-hidden border border-bg/15 ${
                  i === 0 && project.gallery && project.gallery.length > 2 ? "sm:col-span-2" : ""
                }`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes={
                    i === 0 && project.gallery && project.gallery.length > 2
                      ? "(max-width: 640px) 92vw, 960px"
                      : "(max-width: 640px) 92vw, 480px"
                  }
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        )}
        <div>
          <h4 className="font-label text-xs tracking-[0.2em] text-accent">PROBLEM</h4>
          <p className="mt-3 text-sm leading-relaxed text-bg/75">{project.problem}</p>
        </div>
        <div>
          <h4 className="font-label text-xs tracking-[0.2em] text-accent">MY ROLE</h4>
          <p className="mt-3 text-sm leading-relaxed text-bg/75">{project.role}</p>
        </div>
        <div className="sm:col-span-2">
          <h4 className="font-label text-xs tracking-[0.2em] text-accent">KEY DECISIONS</h4>
          <ul className="mt-3 space-y-3">
            {project.decisions.map((d, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-bg/75">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-label text-xs tracking-[0.2em] text-accent">TRADE-OFFS</h4>
          <p className="mt-3 text-sm leading-relaxed text-bg/75">{project.tradeoffs}</p>
        </div>
        <div>
          <h4 className="font-label text-xs tracking-[0.2em] text-accent">OUTCOME</h4>
          <p className="mt-3 text-sm leading-relaxed text-bg/75">{project.outcome}</p>
        </div>
        <div className="flex gap-6 sm:col-span-2">
          {project.liveHref && (
            <a
              href={project.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="font-label text-xs tracking-widest text-bg underline decoration-bg/30 underline-offset-4 hover:text-accent hover:decoration-accent"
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
              className="font-label text-xs tracking-widest text-bg underline decoration-bg/30 underline-offset-4 hover:text-accent hover:decoration-accent"
            >
              REPO
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
