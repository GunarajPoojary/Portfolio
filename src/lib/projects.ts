import { archiveProjects } from "@/data/archive";
import { projects } from "@/data/projects";
import { formatPeriod } from "@/lib/utils";
import type {
  ArchiveProject,
  ListItem,
  Project,
  ProjectCategory,
} from "@/types";

export function getProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return getProjects().filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** "2025-05" becomes "2025-05-31" so month-only dates sort after exact days in that month. */
const toSortDate = (d: string) => (d.length === 7 ? `${d}-31` : d);

function fromProject(p: Project): ListItem {
  const play = p.links?.playable;
  const candidates = [
    { label: "Code", href: p.links?.repository?.github },
    { label: "Play in browser", href: play?.webgl },
    { label: "Play on itch.io", href: play?.itch },
    { label: "Play on Steam", href: play?.steam },
    { label: "Google Play", href: play?.googlePlay },
    { label: "App Store", href: play?.appStore },
    { label: "Website", href: play?.website },
  ];
  const ongoing = p.status === "In Progress" || p.status === "In Development";

  return {
    key: p.slug,
    title: p.title,
    summary: p.summary ?? p.subtitle ?? "",
    category: p.category,
    sortDate: toSortDate(p.duration?.end ?? p.duration?.start ?? "0000-00"),
    period: formatPeriod(p.duration, ongoing),
    featured: p.featured,
    sourceLost: !!p.sourceLost,
    detailHref: `/projects/${p.slug}`,
    links: candidates.filter((l): l is { label: string; href: string } => !!l.href),
  };
}

function fromArchive(a: ArchiveProject): ListItem {
  const month = a.date.slice(0, 7);
  const links: ListItem["links"] = [];
  if (a.github) links.push({ label: "Code", href: a.github });
  if (a.webgl) links.push({ label: "Play in browser", href: a.webgl });

  return {
    key: a.slug,
    title: a.title,
    summary: a.summary,
    category: a.category,
    sortDate: toSortDate(a.date),
    period: formatPeriod({ start: month, end: month }),
    featured: false,
    sourceLost: !!a.sourceLost,
    links,
  };
}

/** Every project in one category (full and small ones together), newest first. */
export function getListItems(category: ProjectCategory): ListItem[] {
  return [
    ...projects.filter((p) => p.category === category).map(fromProject),
    ...archiveProjects.filter((a) => a.category === category).map(fromArchive),
  ].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}
