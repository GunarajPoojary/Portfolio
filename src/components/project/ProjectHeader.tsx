import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

function formatDuration(project: Project) {
  if (!project.duration) return null;
  return `${project.duration.start} – ${project.duration.end ?? "Present"}`;
}

export function ProjectHeader({ project }: { project: Project }) {
  const duration = formatDuration(project);

  return (
    <>
      <h1>{project.title}</h1>
      {project.subtitle && <p className="sub">{project.subtitle}</p>}

      <div className="chips">
        <Tag bold>
          {project.projectType} · {project.status}
        </Tag>
        <Tag bold>{project.engine}</Tag>
        {project.platforms.map((p) => (
          <Tag bold key={p.name}>
            {p.name}
          </Tag>
        ))}
        {project.genres?.map((g) => (
          <Tag bold key={g}>
            {g}
          </Tag>
        ))}
        {duration && <Tag bold>{duration}</Tag>}
      </div>
    </>
  );
}
