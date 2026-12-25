"use client";

import { GithubIcon, GooglePlayIcon, ItchIcon, UnityIcon } from "@/components/ui/Icons";
import type { ListItem, ProjectCategory, ProjectStatus } from "@/types";
import { useEffect, useRef, useState } from "react";
import "./featured.css";

type Filter = "selected" | "all" | ProjectCategory;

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

const PIC_BG = ["var(--bio)", "var(--org)", "var(--experience)", "var(--home)"];
const MON_COLOR = ["var(--home)", "var(--projects)", "var(--bio)", "var(--paper)"];

function Clip({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    video.play().catch(() => {
      video.controls = true;
    });
  }, [src]);

  return (
    <video ref={ref} src={src} poster={poster} loop muted playsInline preload="metadata" aria-label={`Gameplay of ${title}`} />
  );
}

function Card({ item, index, animate }: { item: ListItem; index: number; animate: boolean }) {
  return (
    <article className={`card${animate ? " draw" : ""}`}>
      {item.status && <span className={`badge ${item.status}`}>{STATUS_LABELS[item.status]}</span>}
      <div className="pic" style={{ background: PIC_BG[index % PIC_BG.length] }}>
        {item.featured && item.clip ? (
          <Clip src={item.clip} poster={item.thumbnail} title={item.title} />
        ) : item.thumbnail ? (
          <img src={item.thumbnail} alt={`Screenshot of ${item.title}`} loading="lazy" />
        ) : (
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <use href="#mon" style={{ color: MON_COLOR[index % MON_COLOR.length] }} />
          </svg>
        )}
      </div>
      <div className="body">
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {item.featured && item.built && <p className="built">{item.built}</p>}

        {item.links.length > 0 && (
          <div className="acts">
            {item.links.map((l) => {
              const Icon = LINK_ICONS[l.icon];
              return (
                <a
                  key={`${l.icon}-${l.href}`}
                  className={`mini ${l.kind}`}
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
      </div>
    </article>
  );
}

export function Projects({ selected, others }: { selected: ListItem[]; others: ListItem[] }) {
  const [filter, setFilter] = useState<Filter>("selected");
  const all = [...selected, ...others];

  const shown =
    filter === "selected"
      ? selected
      : filter === "all"
        ? all
        : all.filter((item) => item.categories.includes(filter));

  const featured = shown.find((item) => item.featured);
  const rest = shown.filter((item) => item !== featured);
  const animate = filter !== "selected";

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

      {featured && (
        <div className="hand featured">
          <Card key={featured.key} item={featured} index={0} animate={animate} />
        </div>
      )}

      {rest.length > 0 && (
        <div className="hand">
          {rest.map((item, i) => (
            <Card key={item.key} item={item} index={i} animate={animate} />
          ))}
        </div>
      )}
    </section>
  );
}
