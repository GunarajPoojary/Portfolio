import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectTechnologies({ project }: { project: Project }) {
  return (
    <Section title="Technologies">
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <div key={tech.name} className="border px-3 py-2 space-y-0.5">
            <p className="text-sm">{tech.name}</p>
            <p className="text-xs text-muted-foreground">{tech.category}</p>
          </div>
        ))}
      </div>

      {project.architecture && (
        <div className="grid grid-cols-2 gap-4 pt-2">
          {project.architecture.principles && project.architecture.principles.length > 0 && (
            <div className="border p-4 space-y-2">
              <p className="text-sm text-muted-foreground">Principles</p>
              <div className="flex flex-wrap gap-2">
                {project.architecture.principles.map((p) => (
                  <span key={p} className="border px-2 py-0.5 text-xs">{p}</span>
                ))}
              </div>
            </div>
          )}
          {project.architecture.patterns && project.architecture.patterns.length > 0 && (
            <div className="border p-4 space-y-2">
              <p className="text-sm text-muted-foreground">Patterns</p>
              <div className="flex flex-wrap gap-2">
                {project.architecture.patterns.map((p) => (
                  <span key={p} className="border px-2 py-0.5 text-xs">{p}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
