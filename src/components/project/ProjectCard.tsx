import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="block group">
      <div className="border rounded-2xl overflow-hidden flex flex-col h-full">
        {/* Fixed-ratio frame: every card is the same shape. object-contain
            guarantees the image is never cropped — portrait images get
            empty space on the sides, landscape images get it top/bottom. */}
        <div className="relative w-full aspect-[4/3] bg-muted/30 flex items-center justify-center overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-contain"
          />
        </div>

        <div className="p-3 border-t space-y-2">
          <div className="flex justify-between items-center gap-2">
            <p className={`font-semibold truncate ${featured ? "text-base" : "text-sm"}`}>
              {project.title}
            </p>
            <span className="border px-2 py-0.5 text-xs shrink-0">{project.status}</span>
          </div>

          {project.subtitle && (
            <p className="text-sm text-muted-foreground truncate">{project.subtitle}</p>
          )}

          <div className="flex flex-wrap gap-2">
            {project.genres?.map((genre) => (
              <span key={genre} className="border px-2 py-0.5 text-xs">{genre}</span>
            ))}
            {project.platforms.map((platform) => (
              <span key={platform.name} className="border px-2 py-0.5 text-xs">
                {platform.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}