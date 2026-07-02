import { ProjectSection } from "./ProjectSection";
import { Chip } from "@/components/ui/Chip";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project, TechnologyCategory } from "@/types";

const categoryOrder: TechnologyCategory[] = [
  "Engine", "Language", "Architecture", "Pattern",
  "Package", "Tool", "SDK", "AI", "Design", "Collaboration", "Third Party API",
];

export function ProjectTechnologies({ project }: { project: Project }) {
  const grouped = categoryOrder.reduce<Record<string, string[]>>((acc, cat) => {
    const names = project.technologies.filter((t) => t.category === cat).map((t) => t.name);
    if (names.length) acc[cat] = names;
    return acc;
  }, {});

  return (
    <ProjectSection title="Technologies" num="06">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <RevealOnScroll>
          <div className="space-y-6">
            {Object.entries(grouped).map(([cat, names]) => (
              <div key={cat}>
                <h4 className="font-label tracking-[.1em] uppercase text-[.74rem] text-[var(--muted)] mb-3">{cat}</h4>
                <div className="flex flex-wrap gap-2">
                  {names.map((name) => <Chip key={name}>{name}</Chip>)}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {project.architecture && (
          <RevealOnScroll>
            <div className="border border-[var(--line-strong)] p-8">
              {project.architecture.principles && project.architecture.principles.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-label tracking-[.1em] uppercase text-[.76rem] text-[var(--muted)] mb-4">Principles</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.principles.map((p) => <Chip key={p}>{p}</Chip>)}
                  </div>
                </div>
              )}
              {project.architecture.patterns && project.architecture.patterns.length > 0 && (
                <div>
                  <h4 className="font-label tracking-[.1em] uppercase text-[.76rem] text-[var(--muted)] mb-4">Patterns</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.patterns.map((p) => <Chip key={p}>{p}</Chip>)}
                  </div>
                </div>
              )}
            </div>
          </RevealOnScroll>
        )}
      </div>
    </ProjectSection>
  );
}