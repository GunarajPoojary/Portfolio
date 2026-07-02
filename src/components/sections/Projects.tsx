"use client";

import { useState } from "react";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { TagLabel } from "@/components/ui/TagLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Section } from "@/components/ui/Section";
import { Pill, PillArrow } from "@/components/ui/Pill";

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const allProjects = getProjects();
  const featured = allProjects.filter((p) => p.featured).slice(0, 3);
  const rest = allProjects.filter((p) => !featured.includes(p));
  const visible = showAll ? allProjects : featured;
  const hasMore = rest.length > 0;

  return (
    <Section
      id="projects"
      data-index="01"
      pattern="light"
      cornerSlice="dark"
      className="py-28"
    >
      <div className="max-w-[var(--container)] mx-auto px-7">
        <RevealOnScroll className="mb-10">
          <TagLabel word="Projects" num="01" />
          <h2 className="section-title text-[var(--ink)]">
            Shipped &amp; in progress
          </h2>
          <p className="text-[var(--muted)] leading-relaxed max-w-[560px] mt-2">
            Games, tools, and systems — spanning gameplay programming, editor
            tooling, and performance engineering.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((project) => (
            <RevealOnScroll key={project.slug}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-12">
            <Pill variant="dark" onClick={() => setShowAll((v) => !v)} className="group">
              {showAll ? "Show Less" : "View All Projects"} <PillArrow />
            </Pill>
          </div>
        )}
      </div>
    </Section>
  );
}
