"use client";

import { useState } from "react";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";

export function Projects() {
  const [showAll, setShowAll] = useState(false);

  const allProjects = getProjects();
  const featured = allProjects.filter((p) => p.featured).slice(0, 3);
  const rest = allProjects.filter((p) => !featured.includes(p));
  const hasMore = rest.length > 0;

  const visible = showAll ? allProjects : featured;

  return (
    <section id="projects" className="border p-8 space-y-6">
      <h2>Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured={project.featured}
          />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="border px-6 py-2 text-sm"
          >
            {showAll ? "Show Less" : "View All Projects"}
          </button>
        </div>
      )}
    </section>
  );
}