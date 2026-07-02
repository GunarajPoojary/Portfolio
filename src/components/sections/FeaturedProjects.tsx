"use client";

import { useState } from "react";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";

export function FeaturedProjects() {
  const [showAll, setShowAll] = useState(false);

  const allProjects = getProjects();
  const visibleProjects = showAll ? allProjects : allProjects.slice(0, 3);
  const hasMore = allProjects.length > 3;

  return (
    <section className="border p-8 space-y-6">
      <h2>Featured Projects</h2>

      <div className="grid grid-cols-3 gap-4">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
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