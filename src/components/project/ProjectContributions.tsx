import type { Contribution } from "@/types";

interface ProjectContributionsProps {
  contributions: Contribution[];
}

export function ProjectContributions({
  contributions,
}: ProjectContributionsProps) {
  return (
    <div className="flex flex-col divide-y divide-ink">
      {contributions.map((contribution) => (
        <div key={contribution.category} className="py-6 first:pt-0 last:pb-0">
          <h4 className="text-[0.95rem] mb-3">{contribution.category}</h4>
          <ul className="flex flex-col gap-3 list-none m-0 p-0">
            {contribution.items.map((item, i) => (
              <li
                key={i}
                className="relative pl-6 text-[0.9rem] text-muted-ink"
              >
                <span className="absolute left-0 text-ink">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
