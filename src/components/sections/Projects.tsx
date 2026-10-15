"use client";

import { GithubIcon, GooglePlayIcon, ItchIcon, UnityIcon } from "@/components/ui/Icons";
import type { ListItem, ProjectCategory, ProjectStatus } from "@/types";
import { useState } from "react";

type Filter = "selected" | "all" | ProjectCategory;

const BADGE_STYLE: "sticker" | "tape" | "tab" = "tab";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  ongoing: "On going",
  canceled: "Canceled",
  onhold: "On hold",
};

const LINK_ICONS = {
  github: GithubIcon,
  itch: ItchIcon,
  unity: UnityIcon,
  googleplay: GooglePlayIcon,
};

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "selected", label: "Selected Works" },
  { id: "gamejam", label: "Game Jams" },
  { id: "internship", label: "Internships" },
  { id: "personal", label: "Personal Projects" },
];

const PIC_BG = ["var(--teal)", "var(--deep)", "var(--ember)", "var(--pink)"];
const MON_COLOR = ["var(--pink)", "var(--lime)", "var(--teal)", "var(--bone)"];

export function Projects({ selected, others }: { selected: ListItem[]; others: ListItem[] }) {
  const [filter, setFilter] = useState<Filter>("selected");
  const all = [...selected, ...others];

  const shown =
    filter === "selected"
      ? selected
      : filter === "all"
        ? all
        : all.filter((item) => item.categories.includes(filter));

  const status =
    filter === "selected"
      ? "Showing selected works."
      : filter === "all"
        ? `Showing all ${all.length} projects.`
        : shown.length > 0
          ? `Showing ${FILTERS.find((f) => f.id === filter)?.label}.`
          : "No projects in this category yet.";

  return (
    <section id="projects">
      <h2>Projects</h2>
      <p className="sub" role="status">
        {status}
      </p>

      <div className="filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="hand" id="project-list">
        {shown.map((item, i) => (
          <article key={item.key} className={`card${filter === "selected" ? "" : " draw"}`}>
            {item.status && <span className={`badge ${BADGE_STYLE} ${item.status}`}>{STATUS_LABELS[item.status]}</span>}
            <div className="pic" style={{ background: PIC_BG[i % PIC_BG.length] }}>
              {item.thumbnail ? (
                <img src={item.thumbnail} alt={`Screenshot of ${item.title}`} loading="lazy" />
              ) : (
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#mon" style={{ color: MON_COLOR[i % MON_COLOR.length] }} />
                </svg>
              )}
            </div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>

            {item.links.length > 0 && (
              <div className="acts">
                {item.links.map((l) => {
                  const Icon = LINK_ICONS[l.icon];
                  return (
                    <a
                      key={`${l.icon}-${l.href}`}
                      className={`mini ${l.kind === "demo" ? "demo" : "src"}`}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${l.label}: ${item.title}`}
                    >
                      <Icon />
                      {l.label}
                    </a>
                  );
                })}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}