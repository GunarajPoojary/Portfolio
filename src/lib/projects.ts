import { asset } from "@/lib/asset";
import { otherProjects } from "@/data/projects/otherProjects";
import { selectedProjects } from "@/data/projects/selectedProjects";
import type { ListItem, Project } from "@/types";

const isMissing = (value?: string) => !value || /placeholder/i.test(value);

function fromProject(p: Project): ListItem {
  const links: ListItem["links"] = [];
  if (!isMissing(p.unityplay)) links.push({ label: "Play in browser", href: p.unityplay!, icon: "unity", kind: "demo" });
  if (!isMissing(p.itch)) links.push({ label: "Play on itch.io", href: p.itch!, icon: "itch", kind: "demo" });
  if (!isMissing(p.googleplay)) links.push({ label: "Get on Google Play", href: p.googleplay!, icon: "googleplay", kind: "demo" });
  if (!isMissing(p.github)) links.push({ label: "View code", href: p.github!, icon: "github", kind: "src" });

  return {
    key: p.slug,
    featured: p.featured,
    clip: isMissing(p.clip) ? undefined : asset(p.clip!),
    built: isMissing(p.built) ? undefined : p.built,
    title: p.title,
    summary: p.summary,
    thumbnail: isMissing(p.thumbnail) ? undefined : asset(p.thumbnail),
    clip: isMissing(p.clip) ? undefined : asset(p.clip!),
    categories: p.categories,
    status: p.status,
    links,
  };
}

export const getSelectedItems = (): ListItem[] => selectedProjects.map(fromProject);

export const getOtherItems = (): ListItem[] => otherProjects.map(fromProject);