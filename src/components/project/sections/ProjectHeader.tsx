import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectHeader({ project }: { project: Project }) {
  return (
    <Section>
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h1>{project.title}</h1>
          {project.subtitle && (
            <p className="text-muted-foreground">{project.subtitle}</p>
          )}
        </div>
        <span className="border px-3 py-1 text-sm">{project.status}</span>
      </div>

      <div className="flex flex-wrap gap-2 pt-2">
        <span className="border px-2 py-0.5 text-xs">{project.projectType}</span>
        {project.genres?.map((genre) => (
          <span key={genre} className="border px-2 py-0.5 text-xs">{genre}</span>
        ))}
        {project.platforms.map((platform) => (
          <span key={platform.name} className="border px-2 py-0.5 text-xs">
            {platform.name}
          </span>
        ))}
      </div>

      {project.disclaimer && (
        <p className="text-xs text-muted-foreground border-t pt-2 mt-2">
          {project.disclaimer}
        </p>
      )}
    </Section>
  );
}
