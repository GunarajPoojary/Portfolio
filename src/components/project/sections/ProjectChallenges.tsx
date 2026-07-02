import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectChallenges({ project }: { project: Project }) {
  const challenges = project.challenges?.filter((c) => c.challenge.trim());
  if (!challenges || challenges.length === 0) return null;

  return (
    <ProjectSection title="Engineering Challenges" num="09" pattern="light">
      <div className="space-y-6">
        {challenges.map((c, i) => (
          <RevealOnScroll key={i}>
            <div
              className="p-6 rounded-[6px]"
              style={{
                background: "var(--paper-dim)",
                clipPath: "polygon(0 0,100% 0,100% 94%,98% 100%,0 100%)",
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <p className="font-label font-bold tracking-[.1em] uppercase text-[.68rem] text-[var(--accent)] mb-2">
                    Challenge
                  </p>
                  <p className="text-[var(--ink)] leading-[1.65] text-[.92rem]">{c.challenge}</p>
                </div>
                {c.action && (
                  <div>
                    <p className="font-label font-bold tracking-[.1em] uppercase text-[.68rem] text-[var(--muted)] mb-2">
                      Action
                    </p>
                    <p className="text-[var(--ink)] leading-[1.65] text-[.92rem]">{c.action}</p>
                  </div>
                )}
                {c.result && (
                  <div>
                    <p className="font-label font-bold tracking-[.1em] uppercase text-[.68rem] text-[var(--muted)] mb-2">
                      Result
                    </p>
                    <p className="text-[var(--ink)] leading-[1.65] text-[.92rem]">{c.result}</p>
                  </div>
                )}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </ProjectSection>
  );
}
