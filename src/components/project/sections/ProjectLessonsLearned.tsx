import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectLessonsLearned({ project }: { project: Project }) {
  const lessons = project.lessonsLearned?.filter((l) => l.trim());
  if (!lessons || lessons.length === 0) return null;

  return (
    <Section title="Lessons Learned">
      <ul className="space-y-2">
        {lessons.map((lesson, i) => (
          <li key={i} className="border p-3 text-sm">— {lesson}</li>
        ))}
      </ul>
    </Section>
  );
}
