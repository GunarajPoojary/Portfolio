import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 3);
  const hasMore = getFeaturedProjects().length > 3;

  return (
    <section className="border p-8 space-y-6">
      <h2>Featured Projects</h2>

      <div className="grid grid-cols-3 gap-4">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <Link href="/projects">
            <button className="border px-6 py-2 text-sm">
              View All Projects
            </button>
          </Link>
        </div>
      )}
    </section>
  );
}