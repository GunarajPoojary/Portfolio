import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectChallenges({ project }: { project: Project }) {
  const challenges = project.challenges?.filter((c) => c.challenge.trim());
  if (!challenges || challenges.length === 0) return null;

  return (
    <ProjectSection title="Engineering Challenges" num="09">
      <div className="space-y-6">
        {challenges.map((c, i) => (
          <RevealOnScroll key={i}>
            <div className="border border-[var(--line-strong)] p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <p className="font-label tracking-[.1em] uppercase text-[.66rem] text-[var(--muted)] mb-2">Challenge</p>
                  <p className="leading-[1.65] text-[.9rem]">{c.challenge}</p>
                </div>
                {c.action && (
                  <div>
                    <p className="font-label tracking-[.1em] uppercase text-[.66rem] text-[var(--muted)] mb-2">Action</p>
                    <p className="leading-[1.65] text-[.9rem]">{c.action}</p>
                  </div>
                )}
                {c.result && (
                  <div>
                    <p className="font-label tracking-[.1em] uppercase text-[.66rem] text-[var(--muted)] mb-2">Result</p>
                    <p className="leading-[1.65] text-[.9rem]">{c.result}</p>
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