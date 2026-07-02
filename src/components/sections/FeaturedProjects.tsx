"use client";

import { useMemo, useState } from "react";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { ProjectFilterBar } from "@/components/project/ProjectFilterBar";
import { SectionWrap } from "@/components/layout/SectionWrap";

const INITIAL_COUNT = 3;

function primaryCategory(project: ReturnType<typeof getProjects>[number]) {
  return project.genres?.[0] ?? project.projectType;
}

export function FeaturedProjects() {
  const projects = useMemo(() => getProjects(), []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map(primaryCategory)));
    return ["All", ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const visibleProjects = useMemo(() => {
    return projects.filter((project, index) => {
      const matchesCategory =
        activeCategory === "All" || primaryCategory(project) === activeCategory;
      const isExtra = index >= INITIAL_COUNT;
      const visible =
        matchesCategory && (expanded || !isExtra || activeCategory !== "All");
      return visible;
    });
  }, [projects, activeCategory, expanded]);

  const showViewAll =
    activeCategory === "All" && projects.length > INITIAL_COUNT;

  return (
    <SectionWrap
      id="work"
      label="Selected Work"
      title="Shipped & Prototyped"
      description={`${projects.length} projects across gameplay systems, tools, and full releases.`}
      fullWidthBorder
    >
      <ProjectFilterBar
        categories={categories}
        active={activeCategory}
        onSelect={(category) => {
          setActiveCategory(category);
        }}
      />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {showViewAll && (
        <div className="text-center mt-8">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="font-mono text-[0.82rem] tracking-[0.03em] px-[1.4rem] py-3 border-2 border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {expanded ? "Show Fewer Projects" : "View All Projects"}
          </button>
        </div>
      )}
    </SectionWrap>
  );
}
