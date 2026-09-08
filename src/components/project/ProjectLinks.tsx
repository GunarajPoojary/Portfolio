import type { ProjectLinks as ProjectLinksType } from "@/types";
import { Pill } from "@/components/ui/Pill";

interface ProjectLinksProps {
  links: ProjectLinksType;
}

export function ProjectLinks({ links }: ProjectLinksProps) {
  const items = [
    { href: links.repository?.github, label: "Repository" },
    { href: links.repository?.sourceCode, label: "Source Code" },
    { href: links.playable?.itch, label: "Play on itch.io" },
    { href: links.playable?.steam, label: "Play on Steam" },
    { href: links.playable?.googlePlay, label: "Google Play" },
    { href: links.playable?.appStore, label: "App Store" },
    { href: links.playable?.website, label: "Play / Website" },
  ].filter((item): item is { href: string; label: string } => !!item.href);

  return (
    <div className="flex flex-wrap gap-[0.9rem]">
      {items.map((item) => (
        <Pill key={item.label} href={item.href} external>
          {item.label}
        </Pill>
      ))}
    </div>
  );
}
