import type { ProjectLinks as ProjectLinksType } from "@/types";

interface ProjectLinksProps {
  links: ProjectLinksType;
}

function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-[0.82rem] tracking-[0.03em] px-[1.4rem] py-3 border-2 border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
    >
      {children}
    </a>
  );
}

export function ProjectLinks({ links }: ProjectLinksProps) {
  return (
    <div className="flex flex-wrap gap-[0.9rem]">
      {links.repository?.github && (
        <LinkButton href={links.repository.github}>Repository</LinkButton>
      )}
      {links.repository?.sourceCode && (
        <LinkButton href={links.repository.sourceCode}>Source Code</LinkButton>
      )}
      {links.playable?.itch && <LinkButton href={links.playable.itch}>Play on itch.io</LinkButton>}
      {links.playable?.steam && <LinkButton href={links.playable.steam}>Play on Steam</LinkButton>}
      {links.playable?.googlePlay && (
        <LinkButton href={links.playable.googlePlay}>Google Play</LinkButton>
      )}
      {links.playable?.appStore && <LinkButton href={links.playable.appStore}>App Store</LinkButton>}
      {links.playable?.website && <LinkButton href={links.playable.website}>Play / Website</LinkButton>}
    </div>
  );
}
