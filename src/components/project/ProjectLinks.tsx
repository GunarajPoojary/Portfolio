import type { ProjectLinks as ProjectLinksType } from "@/types";

export function ProjectLinks({ links }: { links: ProjectLinksType }) {
  const items: { label: string; href?: string }[] = [
    { label: "Repository", href: links.repository?.github },
    { label: "Source code", href: links.repository?.sourceCode },
    { label: "Play in browser", href: links.playable?.webgl },
    { label: "Play on itch.io", href: links.playable?.itch },
    { label: "Play on Steam", href: links.playable?.steam },
    { label: "Google Play", href: links.playable?.googlePlay },
    { label: "App Store", href: links.playable?.appStore },
    { label: "Play / Website", href: links.playable?.website },
  ];
  const present = items.filter((i): i is { label: string; href: string } => !!i.href);

  return (
    <div className="lk">
      {present.map((item, i) => (
        <a
          key={item.label}
          className={`sk${i === 0 ? " ink" : ""}`}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}


