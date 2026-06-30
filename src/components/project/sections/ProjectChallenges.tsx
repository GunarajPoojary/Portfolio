import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectChallenges({ project }: { project: Project }) {
  const challenges = project.challenges?.filter((c) => c.challenge.trim());
  if (!challenges || challenges.length === 0) return null;

  return (
    <Section title="Engineering Challenges">
      <div className="space-y-4">
        {challenges.map((c, i) => (
          <div key={i} className="border p-4 space-y-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Challenge</p>
              <p className="text-sm">{c.challenge}</p>
            </div>
            {c.action && (
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Action</p>
                <p className="text-sm">{c.action}</p>
              </div>
            )}
            {c.result && (
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Result</p>
                <p className="text-sm">{c.result}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
