import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types";

interface PackedProjectCardProps {
  project: Project;
  colSpan: number;
  rowSpan: number;
  featured: boolean;
}

export function PackedProjectCard({
  project,
  colSpan,
  rowSpan,
  featured,
}: PackedProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block group"
      style={{
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`,
      }}
    >
      <div className="border h-full flex flex-col">
        <div className="relative flex-1 min-h-0 overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-contain"
          />
        </div>

        <div className="p-3 border-t shrink-0 space-y-1">
          <div className="flex justify-between items-center gap-2">
            <p className={`font-semibold truncate ${featured ? "text-base" : "text-sm"}`}>
              {project.title}
            </p>
            <span className="border px-2 py-0.5 text-xs shrink-0">
              {project.status}
            </span>
          </div>

          {featured && project.subtitle && (
            <p className="text-sm text-muted-foreground truncate">
              {project.subtitle}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
