import { archiveProjects } from "@/data/archive";
import { projects } from "@/data/projects";
import type {
  ArchiveProject,
  ListItem,
  Project,
  ProjectCategory,
} from "@/types";

/** "2025-05" becomes "2025-05-31" so month-only dates sort after exact days in that month. */
const toSortDate = (d: string) => (d.length === 7 ? `${d}-31` : d);

const isPlaceholder = (src?: string) => !src || /placeholder/i.test(src);

function fromProject(p: Project): ListItem {
  const play = p.links?.playable;
  const demos = [
    { label: "Play demo", href: play?.webgl },
    { label: "itch.io", href: play?.itch },
    { label: "Steam", href: play?.steam },
    { label: "Google Play", href: play?.googlePlay },
    { label: "App Store", href: play?.appStore },
    { label: "Website", href: play?.website },
  ];
  const source = p.links?.repository?.github ?? p.links?.repository?.sourceCode;

  const links: ListItem["links"] = [];
  for (const d of demos) {
    if (d.href) links.push({ label: d.label, href: d.href, kind: "demo" });
  }
  if (source) links.push({ label: "Source code", href: source, kind: "src" });

  return {
    key: p.slug,
    title: p.title,
    summary: p.summary ?? p.subtitle ?? p.overview,
    label: [p.genres?.[0] ?? p.projectType, p.category].join(" · "),
    category: p.category,
    sortDate: toSortDate(p.duration?.end ?? p.duration?.start ?? "0000-00"),
    featured: p.featured,
    sourceLost: !!p.sourceLost,
    thumbnail: isPlaceholder(p.thumbnail) ? undefined : p.thumbnail,
    links,
  };
}

function fromArchive(a: ArchiveProject): ListItem {
  const links: ListItem["links"] = [];
  if (a.webgl) links.push({ label: "Play demo", href: a.webgl, kind: "demo" });
  if (a.github) links.push({ label: "Source code", href: a.github, kind: "src" });

  return {
    key: a.slug,
    title: a.title,
    summary: a.summary,
    label: a.category,
    category: a.category,
    sortDate: toSortDate(a.date),
    featured: false,
    sourceLost: !!a.sourceLost,
    links,
  };
}

/**
 * Every project as one deck of cards: featured picks first (in your `order`),
 * then everything else newest first.
 */
export function getCardItems(): ListItem[] {
  const byOrder = [...projects].sort((a, b) => a.order - b.order);
  const featured = byOrder.filter((p) => p.featured).map(fromProject);
  const rest = [
    ...byOrder.filter((p) => !p.featured).map(fromProject),
    ...archiveProjects.map(fromArchive),
  ].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  return [...featured, ...rest];
}

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  Professional: "Professional",
  "Game jam": "Game jams",
  Learning: "Learning",
};
