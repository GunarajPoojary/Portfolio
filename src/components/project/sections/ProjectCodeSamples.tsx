import { ProjectSection } from "./ProjectSection";
import { CodeSampleBlock } from "@/components/project/CodeSampleBlock";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectCodeSamples({ project }: { project: Project }) {
  if (!project.codeSamples || project.codeSamples.length === 0) return null;

  return (
    <ProjectSection title="Code Samples" num="08" dark pattern="dark">
      <div className="space-y-6">
        {project.codeSamples.map((sample) => (
          <RevealOnScroll key={sample.title}>
            <CodeSampleBlock sample={sample} />
          </RevealOnScroll>
        ))}
      </div>
    </ProjectSection>
  );
}
