import type { Contributor } from "@/types";

export function ProjectTeam({ contributors }: { contributors: Contributor[] }) {
  return (
    <div className="chips">
      {contributors.map((c, i) => {
        const label = `${c.name} · ${c.role}`;
        return c.website ? (
          <a
            key={i}
            className="tag"
            href={c.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ) : (
          <span key={i} className="tag">
            {label}
          </span>
        );
      })}
    </div>
  );
}
