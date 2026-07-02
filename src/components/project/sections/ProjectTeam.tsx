import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectTeam({ project }: { project: Project }) {
  if (!project.contributors || project.contributors.length === 0) return null;

  return (
    <ProjectSection title="Team" num="02">
      <RevealOnScroll>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.contributors.map((c, i) => (
            <div key={i} className="border border-[var(--line-strong)] p-5">
              <p className="font-label text-[.92rem] mb-1">{c.name.trim()}</p>
              <p className="font-label tracking-[.04em] uppercase text-[.7rem] text-[var(--muted)]">{c.role.trim()}</p>
              {c.website && (
                <a href={c.website} target="_blank" rel="noopener noreferrer" className="block mt-2 font-label text-[.7rem] text-[var(--muted-light)] hover:text-[var(--paper)] underline">
                  {c.website.replace("https://", "")}
                </a>
              )}
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </ProjectSection>
  );
}