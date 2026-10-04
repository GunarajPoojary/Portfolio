import type { Contribution } from "@/types";

export function ProjectContributions({
  contributions,
}: {
  contributions: Contribution[];
}) {
  return (
    <div>
      {contributions.map((c) => (
        <div key={c.category} className="contrib">
          <h4>{c.category}</h4>
          <ul className="dl">
            {c.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
