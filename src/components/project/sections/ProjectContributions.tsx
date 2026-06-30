import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectContributions({ project }: { project: Project }) {
  return (
    <Section title="My Contributions">
      <div className="space-y-4">
        {project.contributions.map((contribution) => (
          <div key={contribution.category} className="border p-4 space-y-2">
            <p className="font-semibold">{contribution.category}</p>
            <ul className="space-y-1">
              {contribution.items.map((item, i) => (
                <li key={i} className="text-sm">— {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
