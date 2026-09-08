import type { Challenge } from "@/types";
import { DividedList, DividedItem } from "@/components/ui/DividedList";
import { DashList } from "@/components/ui/DashList";

interface ProjectChallengesProps {
  challenges?: Challenge[];
  lessonsLearned?: string[];
}

function ChallengeRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[100px_1fr] max-[560px]:grid-cols-1 gap-3 mb-[0.6rem] text-[0.85rem]">
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.05em] text-muted-ink">
        {label}
      </span>
      <span className="text-muted-ink">{value}</span>
    </div>
  );
}

export function ProjectChallenges({ challenges, lessonsLearned }: ProjectChallengesProps) {
  const validChallenges = challenges?.filter((c) => c.challenge.trim()) ?? [];
  const validLessons = lessonsLearned?.filter((l) => l.trim()) ?? [];

  if (validChallenges.length === 0 && validLessons.length === 0) return null;

  return (
    <DividedList>
      {validChallenges.map((challenge, i) => (
        <DividedItem key={i}>
          <ChallengeRow label="Challenge" value={challenge.challenge} />
          {challenge.action && <ChallengeRow label="Action" value={challenge.action} />}
          {challenge.result && <ChallengeRow label="Result" value={challenge.result} />}
        </DividedItem>
      ))}

      {validLessons.length > 0 && (
        <DividedItem title="Lessons Learned">
          <DashList items={validLessons} />
        </DividedItem>
      )}
    </DividedList>
  );
}
