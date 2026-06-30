import { Section } from "@/components/ui/Section";
import { CodeSampleBlock } from "@/components/project/CodeSampleBlock";
import type { Project } from "@/types";

export function ProjectCodeSamples({ project }: { project: Project }) {
  if (!project.codeSamples || project.codeSamples.length === 0) return null;

  return (
    <Section title="Code Samples">
      {project.codeSamples.map((sample) => (
        <CodeSampleBlock key={sample.title} sample={sample} />
      ))}
    </Section>
  );
}
