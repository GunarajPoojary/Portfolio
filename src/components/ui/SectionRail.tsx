"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

interface SectionRailProps {
  sections: { index: string; href: string }[];
}

/**
 * Fixed vertical rail on the right edge of the homepage showing which
 * section is in view — e.g. "00 / 01 / 02 / 03 / 04" with the active
 * one lit up in signal lime, plus prev/next arrows.
 *
 * This mirrors the counter on the right edge of the ZZZ homepage
 * (screenshots show "03", "04", "05" ticking up as the page scrolls).
 * It only belongs on the homepage because the homepage sections are a
 * genuine ordered sequence — the same reasoning ProjectSection already
 * uses for its "num" prop.
 *
 * Hidden below the lg breakpoint: on narrow viewports it would collide
 * with content, and mobile visitors scroll by touch, not by rail.
 */
export function SectionRail({ sections }: SectionRailProps) {
  const indices = sections.map((s) => s.index);
  const active = useActiveSection(indices);
  const activeIdx = Math.max(indices.indexOf(active), 0);

  const goTo = (i: number) => {
    const clamped = Math.min(Math.max(i, 0), sections.length - 1);
    const href = sections[clamped]?.href;
    if (href) {
      document.querySelector(href.replace(window.location.pathname, ""))
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="section-rail hidden lg:flex"
      aria-label="Homepage section index"
    >
      <button
        type="button"
        className="rail-arrow"
        onClick={() => goTo(activeIdx - 1)}
        aria-label="Previous section"
        disabled={activeIdx === 0}
      >
        ▲
      </button>

      <span className="rail-track" aria-hidden="true" />

      <ul className="flex flex-col items-center gap-2.5">
        {sections.map((s, i) => (
          <li key={s.index}>
            <a
              href={s.href}
              className={`rail-num ${i === activeIdx ? "is-active" : ""}`}
            >
              {s.index}
            </a>
          </li>
        ))}
      </ul>

      <span className="rail-track" aria-hidden="true" />

      <button
        type="button"
        className="rail-arrow"
        onClick={() => goTo(activeIdx + 1)}
        aria-label="Next section"
        disabled={activeIdx === sections.length - 1}
      >
        ▼
      </button>
    </nav>
  );
}
