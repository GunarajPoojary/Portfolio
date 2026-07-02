import { ProjectSection } from "./ProjectSection";
import type { Project } from "@/types";

export function ProjectOverview({ project }: { project: Project }) {
  const facts = [
    { label: "Engine", value: project.engine },
    { label: "Languages", value: project.languages.join(", ") },
    { label: "Team Size", value: project.teamSize ?? "—" },
    { label: "Duration", value: project.duration ? `${project.duration.start} — ${project.duration.end ?? "Present"}` : "—" },
  ];

  return (
    <ProjectSection title="Overview" num="01">
      <p className="text-[var(--muted-light)] leading-[1.75] text-[.95rem] max-w-[680px] mb-8">
        {project.overview}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {facts.map((f) => (
          <div key={f.label} className="border border-[var(--line-strong)] p-4">
            <p className="font-label tracking-[.08em] uppercase text-[.68rem] text-[var(--muted)] mb-1">{f.label}</p>
            <p className="text-[.9rem]">{f.value}</p>
          </div>
        ))}
      </div>
    </ProjectSection>
  );
}