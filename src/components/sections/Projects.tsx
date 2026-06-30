import { getProjects } from "@/lib/projects";
import { getImageDimensions } from "@/lib/imageDimensions";
import { RadialProjectGrid } from "@/components/project/RadialProjectGrid";

export async function Projects() {
  const allProjects = getProjects();

  const dimensions = await Promise.all(
    allProjects.map((p) => getImageDimensions(p.thumbnail))
  );

  const items = allProjects.map((project, i) => ({
    project,
    ratio: dimensions[i].ratio,
  }));

  return (
    <section id="projects" className="border p-8 space-y-6">
      <h2>Projects</h2>

      <RadialProjectGrid items={items} />
    </section>
  );
}