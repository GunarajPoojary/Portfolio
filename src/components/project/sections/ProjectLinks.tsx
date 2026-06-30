import { Section } from "@/components/ui/Section";
import type { Project } from "@/types";

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.links) return null;

  const { repository, playable } = project.links;

  return (
    <Section title="Links">
      <div className="flex flex-wrap gap-3">
        {repository?.github && (
          <a href={repository.github} target="_blank" rel="noopener noreferrer">
            <button className="border px-4 py-2 text-sm">GitHub</button>
          </a>
        )}
        {playable?.itch && (
          <a href={playable.itch} target="_blank" rel="noopener noreferrer">
            <button className="border px-4 py-2 text-sm">itch.io</button>
          </a>
        )}
        {playable?.steam && (
          <a href={playable.steam} target="_blank" rel="noopener noreferrer">
            <button className="border px-4 py-2 text-sm">Steam</button>
          </a>
        )}
        {playable?.googlePlay && (
          <a href={playable.googlePlay} target="_blank" rel="noopener noreferrer">
            <button className="border px-4 py-2 text-sm">Google Play</button>
          </a>
        )}
        {playable?.website && (
          <a href={playable.website} target="_blank" rel="noopener noreferrer">
            <button className="border px-4 py-2 text-sm">Website</button>
          </a>
        )}
      </div>
    </Section>
  );
}
