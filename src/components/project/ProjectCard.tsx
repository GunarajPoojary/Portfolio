import Link from "next/link";
import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

interface ProjectCardProps {
  project: Project;
  hidden?: boolean;
}

export function ProjectCard({ project, hidden = false }: ProjectCardProps) {
  const tags = [
    project.engine,
    project.languages[0],
    project.genres?.[0] ?? project.projectType,
  ].filter(Boolean);

  return (
    <article className={`flex flex-col gap-3 ${hidden ? "hidden" : ""}`}>
      <div className="w-full aspect-video border border-ink overflow-hidden bg-ink/[0.04] flex items-center justify-center">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-contain"
        />
      </div>

      <h3 className="text-[1.1rem]">{project.title}</h3>

      <p className="text-[0.85rem] text-muted-ink grow">
        {project.subtitle ?? project.overview}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="self-start font-mono text-[0.78rem] border-b-2 border-ink pb-px"
      >
        View Detail →
      </Link>
    </article>
  );
}