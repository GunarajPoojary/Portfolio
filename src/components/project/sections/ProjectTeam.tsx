import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectTeam({ project }: { project: Project }) {
  if (!project.contributors || project.contributors.length === 0) return null;

  return (
    <Section title="Team">
      <div className="grid grid-cols-2 gap-4">
        {project.contributors.map((c, i) => (
          <div key={i} className="border p-4 space-y-1">
            <p className="font-semibold">{c.name.trim()}</p>
            <p className="text-sm text-muted-foreground">{c.role.trim()}</p>
            {c.website && (
              <a
                href={c.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs hover:underline block pt-1"
              >
                {c.website.replace("https://", "")}
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
