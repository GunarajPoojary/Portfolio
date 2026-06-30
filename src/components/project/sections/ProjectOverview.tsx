import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectOverview({ project }: { project: Project }) {
  return (
    <Section title="Overview">
      <p>{project.overview}</p>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Engine</p>
          <p>{project.engine}</p>
        </div>
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Languages</p>
          <p>{project.languages.join(", ")}</p>
        </div>
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Team Size</p>
          <p>{project.teamSize ?? "—"}</p>
        </div>
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Duration</p>
          <p>
            {project.duration
              ? `${project.duration.start} — ${project.duration.end ?? "Present"}`
              : "—"}
          </p>
        </div>
      </div>
    </Section>
  );
}
