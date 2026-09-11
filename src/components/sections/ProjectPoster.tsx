import type { Project } from "@/data/content";

const PATTERNS = [
  "radial-gradient(circle at 78% 38%, var(--color-accent) 0%, var(--color-ink) 55%)",
  "linear-gradient(155deg, var(--color-accent) 0%, var(--color-ink) 65%)",
  "conic-gradient(from 200deg at 70% 30%, var(--color-ink), var(--color-accent), var(--color-ink))",
];

export function ProjectPoster({ project, className }: { project: Project; className?: string }) {
  const pattern = PATTERNS[Number(project.index) % PATTERNS.length];

  return (
    <div
      className={`relative flex items-end overflow-hidden ${className ?? ""}`}
      style={{ backgroundColor: "var(--color-ink)", backgroundImage: pattern }}
      aria-hidden="true"
    >
      <span className="p-4 font-display text-6xl font-medium text-bg/20">{project.index}</span>
    </div>
  );
}
