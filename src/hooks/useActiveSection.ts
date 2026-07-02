"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section (identified by its `data-index` attribute, e.g. "00")
 * is currently most visible in the viewport.
 *
 * Used by SectionRail (the fixed chapter counter) and by the Navbar (to
 * highlight the matching nav link) so both stay in sync with real scroll
 * position rather than duplicating observer logic.
 */
export function useActiveSection(indices: string[]): string {
  const [active, setActive] = useState(indices[0] ?? "00");

  useEffect(() => {
    const sections = indices
      .map((index) => document.querySelector(`[data-index="${index}"]`))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const index = visible.target.getAttribute("data-index");
          if (index) setActive(index);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-72px 0px 0px 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [indices]);

  return active;
}
