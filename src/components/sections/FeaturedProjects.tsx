"use client";

import { useMemo, useState } from "react";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { ProjectFilterBar } from "@/components/project/ProjectFilterBar";
import { SectionWrap } from "@/components/layout/SectionWrap";
import { PillButton } from "@/components/ui/Pill";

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
      const matchesCategory = activeCategory === "All" || primaryCategory(project) === activeCategory;
      const isExtra = index >= INITIAL_COUNT;
      return matchesCategory && (expanded || !isExtra || activeCategory !== "All");
    });
  }, [projects, activeCategory, expanded]);

  const showViewAll = activeCategory === "All" && projects.length > INITIAL_COUNT;

  return (
    <SectionWrap
      id="work"
      label="Projects "
      title="Selected Work"
      description="Collection of small worlds"
      fullWidthBorder
    >
      <ProjectFilterBar categories={categories} active={activeCategory} onSelect={setActiveCategory} />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {showViewAll && (
        <div className="text-center mt-8">
          <PillButton onClick={() => setExpanded((prev) => !prev)}>
            {expanded ? "Show Fewer Projects" : "View All Projects"}
          </PillButton>
        </div>
      )}
    </SectionWrap>
  );
}
