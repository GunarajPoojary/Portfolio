import type { Challenge } from "@/types";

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

export function ProjectChallenges({
  challenges,
  lessonsLearned,
}: ProjectChallengesProps) {
  const validChallenges = challenges?.filter((c) => c.challenge.trim()) ?? [];
  const validLessons = lessonsLearned?.filter((l) => l.trim()) ?? [];

  if (validChallenges.length === 0 && validLessons.length === 0) return null;

  return (
    <div className="flex flex-col divide-y divide-ink">
      {validChallenges.map((challenge, i) => (
        <div key={i} className="py-6 first:pt-0 last:pb-0">
          <ChallengeRow label="Challenge" value={challenge.challenge} />
          {challenge.action && (
            <ChallengeRow label="Action" value={challenge.action} />
          )}
          {challenge.result && (
            <ChallengeRow label="Result" value={challenge.result} />
          )}
        </div>
      ))}

      {validLessons.length > 0 && (
        <div className="py-6 first:pt-0 last:pb-0">
          <h4 className="text-[0.95rem] mb-3">Lessons Learned</h4>
          <ul className="flex flex-col gap-3 list-none m-0 p-0">
            {validLessons.map((lesson, i) => (
              <li
                key={i}
                className="relative pl-6 text-[0.9rem] text-muted-ink"
              >
                <span className="absolute left-0 text-ink">—</span>
                {lesson}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
