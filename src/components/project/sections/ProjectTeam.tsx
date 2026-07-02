import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectTeam({ project }: { project: Project }) {
  if (!project.contributors || project.contributors.length === 0) return null;

  return (
    <ProjectSection title="Team" num="02" dark pattern="dark">
      <RevealOnScroll>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.contributors.map((c, i) => (
            <div
              key={i}
              className="p-5 rounded-[6px]"
              style={{
                background: "rgba(243,243,234,.06)",
                clipPath: "polygon(0 0,100% 0,100% 90%,95% 100%,0 100%)",
              }}
            >
              <p className="font-label font-bold text-[.95rem] text-[var(--paper)] mb-1">
                {c.name.trim()}
              </p>
              <p className="font-label tracking-[.04em] uppercase text-[.72rem] text-[var(--muted-light)]">
                {c.role.trim()}
              </p>
              {c.website && (
                <a
                  href={c.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-2 font-label text-[.72rem] text-[var(--accent)] hover:underline"
                >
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
