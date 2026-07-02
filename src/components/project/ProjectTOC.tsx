"use client";

import { useEffect, useState } from "react";

interface TOCItem {
  id: string;
  label: string;
}

interface ProjectTOCProps {
  items: TOCItem[];
}

export function ProjectTOC({ items }: ProjectTOCProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  function linkClass(id: string) {
    const base =
      "inline-block font-mono text-[0.7rem] tracking-[0.03em] px-3 py-1.5 border-2 transition-colors";

    if (id === activeId) {
      return base + " border-ink bg-ink text-paper";
    }

    return base + " border-transparent text-muted-ink hover:text-ink";
  }

  return (
    <nav className="sticky top-[57px] z-40 bg-paper border-b-2 border-ink overflow-x-auto">
      <ul className="flex list-none gap-1 m-0 p-0 max-w-[1040px] mx-auto px-[var(--gap)] py-2.5 whitespace-nowrap">
        {items.map((item) => (
          <li key={item.id}>
            <a href={"#" + item.id} className={linkClass(item.id)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}