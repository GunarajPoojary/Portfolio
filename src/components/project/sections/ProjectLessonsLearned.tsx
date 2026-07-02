import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectLessonsLearned({ project }: { project: Project }) {
  const lessons = project.lessonsLearned?.filter((l) => l.trim());
  if (!lessons || lessons.length === 0) return null;

  return (
    <ProjectSection title="Lessons Learned" num="10">
      <ul className="space-y-4">
        {lessons.map((lesson, i) => (
          <RevealOnScroll key={i}>
            <li className="flex gap-5 items-start border-b border-[var(--line)] pb-4 last:border-0 last:pb-0">
              <span className="font-display text-[var(--muted)] text-[1.1rem] leading-none mt-0.5 flex-shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[var(--muted-light)] leading-[1.7] text-[.92rem]">{lesson}</p>
            </li>
          </RevealOnScroll>
        ))}
      </ul>
    </ProjectSection>
  );
}