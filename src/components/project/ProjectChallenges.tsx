import type { Challenge } from "@/types";

interface ProjectChallengesProps {
  challenges?: Challenge[];
  lessonsLearned?: string[];
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="row">
      <b>{label}</b>
      <span>{value}</span>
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
    <div>
      {validChallenges.map((c, i) => (
        <div key={i} className="chal">
          <Row label="Challenge" value={c.challenge} />
          {c.action && <Row label="Action" value={c.action} />}
          {c.result && <Row label="Result" value={c.result} />}
        </div>
      ))}

      {validLessons.length > 0 && (
        <div className="lessons">
          <h4>Lessons learned</h4>
          <ul className="dl">
            {validLessons.map((lesson, i) => (
              <li key={i}>{lesson}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
