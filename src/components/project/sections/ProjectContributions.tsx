import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectContributions({ project }: { project: Project }) {
  return (
    <ProjectSection title="My Contributions" num="05" pattern="light">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {project.contributions.map((c) => (
          <RevealOnScroll key={c.category}>
            <div
              className="p-6 rounded-[6px] h-full"
              style={{
                background: "var(--paper-dim)",
                clipPath: "polygon(0 0,100% 0,100% 92%,96% 100%,0 100%)",
              }}
            >
              <h4 className="font-label font-bold tracking-[.08em] uppercase text-[.78rem] text-[var(--muted)] mb-4">
                {c.category}
              </h4>
              <ul className="space-y-2.5">
                {c.items.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-[.92rem] text-[var(--ink)] leading-[1.6]">
                    <span className="text-[var(--accent)] font-bold mt-0.5 flex-shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </ProjectSection>
  );
}
