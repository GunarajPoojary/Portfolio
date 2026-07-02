import type { Project } from "@/types";
import { Label } from "@/components/ui/Label";
import { Tag } from "@/components/ui/Tag";

interface ProjectHeaderProps {
  project: Project;
}

function formatDuration(project: Project) {
  if (!project.duration) return null;
  return `${project.duration.start} — ${project.duration.end ?? "Present"}`;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const duration = formatDuration(project);

  return (
    <div className="pt-6 pb-10">
      <Label>
        {project.projectType} · {project.status}
      </Label>
      <h1 className="mt-2 text-[clamp(1.9rem,4.5vw,2.8rem)]">{project.title}</h1>
      {project.subtitle && (
        <p className="mt-[0.6rem] max-w-[640px] text-muted-ink text-base">
          {project.subtitle}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mt-5">
        <Tag bold>{project.engine}</Tag>
        {project.platforms.map((platform) => (
          <Tag bold key={platform.name}>
            {platform.name}
          </Tag>
        ))}
        {project.genres?.map((genre) => (
          <Tag bold key={genre}>
            {genre}
          </Tag>
        ))}
        {duration && <Tag bold>{duration}</Tag>}
      </div>
    </div>
  );
}
