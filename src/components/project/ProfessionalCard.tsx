import { Tag } from "@/components/ui/Tag";
import { formatPeriod } from "@/lib/utils";
import type { Project } from "@/types";
import Link from "next/link";

const STATUS_LABEL: Record<string, string> = {
  "In Progress": "Ongoing",
  "In Development": "Ongoing",
};

export function ProfessionalCard({ project }: { project: Project }) {
  const role = project.roles[0] ?? "";
  const ongoing =
    project.status === "In Progress" || project.status === "In Development";
  const badge = [
    /intern/i.test(role) ? "Internship" : null,
    STATUS_LABEL[project.status] ?? project.status,
  ]
    .filter(Boolean)
    .join(" · ");

  const highlights =
    project.highlights ??
    project.contributions.flatMap((c) => c.items).slice(0, 3);

  const meta = [
    role,
    project.teamSize ? `Team of ${project.teamSize}` : null,
    project.summary ?? project.subtitle,
  ]
    .filter(Boolean)
    .join(" · ");

  const tags = [
    project.engine,
    project.languages[0],
    ...project.technologies.slice(0, 2).map((t) => t.name),
  ].filter(Boolean);

  return (
    <article className="job sk">
      <div className="pills top">
        <Tag className="solid">{badge}</Tag>
      </div>
      <div className="jh">
        <h3>{project.title}</h3>
        <span className="when mono">
          {formatPeriod(project.duration, ongoing)}
        </span>
      </div>
      <p className="co">{meta}</p>
      <ul>
        {highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="pills">
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <Link href={`/projects/${project.slug}`} className="more sk ink">
        View project
      </Link>
    </article>
  );
}
