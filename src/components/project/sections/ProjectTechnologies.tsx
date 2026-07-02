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
    const names = project.technologies
      .filter((t) => t.category === cat)
      .map((t) => t.name);
    if (names.length) acc[cat] = names;
    return acc;
  }, {});

  return (
    <ProjectSection title="Technologies" num="06" dark pattern="dark">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Tech by category */}
        <RevealOnScroll>
          <div className="space-y-6">
            {Object.entries(grouped).map(([cat, names]) => (
              <div key={cat}>
                <h4 className="font-label tracking-[.12em] uppercase text-[.78rem] text-[var(--muted-light)] mb-3">
                  {cat}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {names.map((name) => (
                    <Chip key={name} className="border-[var(--line-dark)] text-[var(--muted-light)]">
                      {name}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Architecture */}
        {project.architecture && (
          <RevealOnScroll>
            <div
              className="p-8 rounded-[6px]"
              style={{
                background: "rgba(243,243,234,.06)",
                clipPath: "polygon(0 0,100% 0,100% 92%,90% 100%,0 100%)",
              }}
            >
              {project.architecture.principles && project.architecture.principles.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-label tracking-[.12em] uppercase text-[.82rem] text-[var(--accent)] mb-4">
                    Principles
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.principles.map((p) => (
                      <Chip key={p} className="border-[var(--line-dark)] text-[var(--muted-light)]">{p}</Chip>
                    ))}
                  </div>
                </div>
              )}
              {project.architecture.patterns && project.architecture.patterns.length > 0 && (
                <div>
                  <h4 className="font-label tracking-[.12em] uppercase text-[.82rem] text-[var(--accent)] mb-4">
                    Patterns
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.patterns.map((p) => (
                      <Chip key={p} className="border-[var(--line-dark)] text-[var(--muted-light)]">{p}</Chip>
                    ))}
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
