import Link from "next/link";
import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const tags = [
    project.engine,
    project.languages[0],
    project.genres?.[0] ?? project.projectType,
  ].filter(Boolean);

  return (
    <article className="card">
      <div className="shot thumb sk">
        <img src={project.thumbnail} alt={project.title} />
      </div>

      <h3>{project.title}</h3>
      <p className="over">{project.subtitle ?? project.overview}</p>

      <div className="pills">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <Link href={`/projects/${project.slug}`} className="more sk ink">
        View project
      </Link>
    </article>
  );
}
