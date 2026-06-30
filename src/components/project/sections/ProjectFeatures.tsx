import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectFeatures({ project }: { project: Project }) {
  if (!project.features || project.features.length === 0) return null;

  return (
    <Section title="Features">
      <ul className="space-y-2">
        {project.features.map((feature, i) => (
          <li key={i} className="border p-3 text-sm">{feature}</li>
        ))}
      </ul>
    </Section>
  );
}
