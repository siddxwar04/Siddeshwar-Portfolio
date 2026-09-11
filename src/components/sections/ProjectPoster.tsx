import Image from "next/image";
import type { Project } from "@/data/content";

export function ProjectPoster({
  project,
  className,
  decorative = false,
}: {
  project: Project;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className ?? ""}`}>
      <Image
        src={project.cover}
        alt={decorative ? "" : `${project.title} interface`}
        fill
        sizes="(max-width: 1024px) 92vw, 384px"
        className="object-cover object-top"
      />
    </div>
  );
}
