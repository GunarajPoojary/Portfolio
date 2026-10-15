"use client";

import { useState } from "react";
import { CodeIcon, PlayIcon } from "@/components/ui/Icons";
import type { ListItem } from "@/types";

// Card picture colours when a project has no image (cycled).
const PIC_BG = ["var(--teal)", "var(--deep)", "var(--ember)", "var(--pink)"];
const MON_COLOR = ["var(--pink)", "var(--lime)", "var(--teal)", "var(--bone)"];

const FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "featured", label: "Featured", match: (i: ListItem) => i.featured },
  { id: "pro", label: "Professional", match: (i: ListItem) => i.category === "Professional" },
  { id: "jam", label: "Game jams", match: (i: ListItem) => i.category === "Game jam" },
  { id: "learning", label: "Learning", match: (i: ListItem) => i.category === "Learning" },
];

export function Projects({ items }: { items: ListItem[] }) {
  const [active, setActive] = useState("all");
  const [touched, setTouched] = useState(false);

  // Only offer filters that have at least one project.
  const filters = FILTERS.filter((f) => f.id === "all" || items.some(f.match));
  const current = filters.find((f) => f.id === active) ?? filters[0];
  const shown = items.filter(current.match);

  return (
    <section id="projects">
      <h2>Projects</h2>
      <p className="sub">Games, gameplay systems and tools I&apos;ve built. Pick a deck to filter.</p>

      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            aria-pressed={f.id === current.id}
            onClick={() => {
              setActive(f.id);
              setTouched(true);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr" role="status">
        Showing {shown.length} project{shown.length === 1 ? "" : "s"}.
      </p>

      <div className="hand">
        {shown.map((item, i) => (
          <article
            // The filter id is part of the key so cards "re-deal" when you switch decks.
            key={`${current.id}-${item.key}`}
            className={`card${touched ? " draw" : ""}`}
          >
            <div className="pic" style={{ background: PIC_BG[i % PIC_BG.length] }}>
              {item.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.thumbnail} alt={`Screenshot of ${item.title}`} loading="lazy" />
              ) : (
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#mon" style={{ color: MON_COLOR[i % MON_COLOR.length] }} />
                </svg>
              )}
            </div>
            <h3>{item.title}</h3>
            <div className="cls">{item.label}</div>
            <p>{item.summary}</p>

            {(item.links.length > 0 || item.sourceLost) && (
              <div className="acts">
                {item.links.map((l) => (
                  <a
                    key={`${l.kind}-${l.href}`}
                    className={`mini ${l.kind === "demo" ? "demo" : "src"}`}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${l.label}: ${item.title}`}
                  >
                    {l.kind === "demo" ? <PlayIcon /> : <CodeIcon />}
                    {l.label}
                  </a>
                ))}
                {item.sourceLost && <span className="mini lost">Source lost</span>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
