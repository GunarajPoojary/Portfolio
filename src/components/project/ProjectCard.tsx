import Link from "next/link";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="border p-4 space-y-3">
      <div className="flex justify-between items-start">
        <p className="font-semibold">{project.title}</p>
        <span className="border px-2 py-0.5 text-xs">{project.status}</span>
      </div>

      {project.subtitle && (
        <p className="text-sm text-muted-foreground">{project.subtitle}</p>
      )}

      <div className="flex flex-wrap gap-2">
        {project.genres.map((genre) => (
          <span key={genre} className="border px-2 py-0.5 text-xs">
            {genre}
          </span>
        ))}
        {project.platforms.map((platform) => (
          <span key={platform.name} className="border px-2 py-0.5 text-xs">
            {platform.name}
          </span>
        ))}
      </div>

      <div className="h-28 border flex items-center justify-center text-xs text-muted-foreground">
        [ Thumbnail Placeholder ]
      </div>

      <Link href={`/projects/${project.slug}`}>
        <button className="border px-3 py-1 text-sm w-full">
          View Project
        </button>
      </Link>
    </div>
  );
}
