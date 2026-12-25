"use client";

import { GithubIcon, GooglePlayIcon, ItchIcon, UnityIcon } from "@/components/ui/Icons";
import type { ListItem, ProjectCategory, ProjectStatus } from "@/types";
import { useRef, useState } from "react";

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
  { id: "selected", label: "Featured" },
  { id: "gamejam", label: "Game Jams" },
  { id: "internship", label: "Internships" },
  { id: "personal", label: "Personal Projects" },
];

const PIC_BG = ["var(--bio)", "var(--org)", "var(--experience)", "var(--home)"];
const MON_COLOR = ["var(--home)", "var(--projects)", "var(--bio)", "var(--paper)"];

function Preview({ item, index }: { item: ListItem; index: number }) {
  const [playing, setPlaying] = useState(false);
  const pointer = useRef("");

  return (
    <div
      className="pic"
      style={{ background: PIC_BG[index % PIC_BG.length] }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || !item.clip) return;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setPlaying(false);
      }}
    >
      {item.thumbnail ? (
        <img src={item.thumbnail} alt={`Screenshot of ${item.title}`} loading="lazy" />
      ) : (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <use href="#mon" style={{ color: MON_COLOR[index % MON_COLOR.length] }} />
        </svg>
      )}
      {item.clip && playing && (
        <video src={item.clip} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      {item.clip && (
        <button
          type="button"
          className="clip-btn"
          aria-label={`${playing ? "Stop" : "Play"} clip: ${item.title}`}
          onPointerDown={(e) => {
            pointer.current = e.pointerType;
          }}
          onClick={(e) => {
            const mouseClick = e.detail > 0 && pointer.current === "mouse";
            setPlaying((value) => (mouseClick ? true : !value));
          }}
        >
          {playing ? "❚❚" : "▶"}
        </button>
      )}
    </div>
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

  const status =
    filter === "selected"
      ? "Showing featured projects."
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

      <div className="hand">
        {shown.map((item, i) => (
          <article key={item.key} className={`card${filter === "selected" ? "" : " draw"}`}>
            {item.status && <span className={`badge ${item.status}`}>{STATUS_LABELS[item.status]}</span>}
            <Preview item={item} index={i} />
            <h3>{item.title}</h3>
            <p>{item.summary}</p>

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
          </article>
        ))}
      </div>
    </section>
  );
}
