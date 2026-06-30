import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectCover({ project }: { project: Project }) {
  if (!project.cover) return null;

  return (
    <Section title="Cover">
      <img
        src={project.cover}
        alt={`${project.title} cover`}
        className="w-full object-cover"
      />
    </Section>
  );
}
