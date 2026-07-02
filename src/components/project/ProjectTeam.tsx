import type { Contributor } from "@/types";
import { Tag } from "@/components/ui/Tag";

interface ProjectTeamProps {
  contributors: Contributor[];
}

export function ProjectTeam({ contributors }: ProjectTeamProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {contributors.map((contributor, i) => {
        const content = (
          <>
            <span>{contributor.name}</span>
            <span className="text-muted-ink"> · {contributor.role}</span>
          </>
        );

        return contributor.website ? (
          <a
            key={i}
            href={contributor.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-ink hover:text-paper transition-colors"
          >
            <Tag bold>{content}</Tag>
          </a>
        ) : (
          <Tag bold key={i}>
            {content}
          </Tag>
        );
      })}
    </div>
  );
}
