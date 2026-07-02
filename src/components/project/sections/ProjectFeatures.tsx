import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectFeatures({ project }: { project: Project }) {
  if (!project.features || project.features.length === 0) return null;

  return (
    <ProjectSection title="Features" num="03">
      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {project.features.map((feature, i) => (
          <RevealOnScroll key={i}>
            <li className="flex gap-4 items-start border border-[var(--line)] p-4">
              <span className="font-display text-[var(--muted)] text-[1.1rem] leading-none mt-0.5 flex-shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[.92rem] leading-[1.6]">{feature}</p>
            </li>
          </RevealOnScroll>
        ))}
      </ul>
    </ProjectSection>
  );
}