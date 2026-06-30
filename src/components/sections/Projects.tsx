import { getProjects } from "@/lib/projects";
import { getImageDimensions } from "@/lib/imageDimensions";
import { packProjects, PACK_CONFIG } from "@/lib/packGrid";
import { PackedProjectCard } from "@/components/project/PackedProjectCard";

export async function Projects() {
  const allProjects = getProjects();

  const dimensions = await Promise.all(
    allProjects.map((p) => getImageDimensions(p.thumbnail))
  );

  const packed = packProjects(
    allProjects.map((p, i) => ({
      slug: p.slug,
      ratio: dimensions[i].ratio,
      featured: p.featured,
    }))
  );

  return (
    <section id="projects" className="border p-8 space-y-6">
      <h2>Projects</h2>

      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${PACK_CONFIG.columns}, minmax(0, 1fr))`,
          gridAutoRows: `${PACK_CONFIG.rowUnit}px`,
          gridAutoFlow: "dense",
        }}
      >
        {allProjects.map((project, i) => (
          <PackedProjectCard
            key={project.slug}
            project={project}
            colSpan={packed[i].colSpan}
            rowSpan={packed[i].rowSpan}
            featured={project.featured}
          />
        ))}
      </div>
    </section>
  );
}