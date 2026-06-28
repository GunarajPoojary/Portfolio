function ProjectCard() {
  return (
    <div className="border p-4 h-48 flex items-center justify-center">
      Project Card
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <section className="border p-8 space-y-6">
      <h2>Featured Projects</h2>

      <div className="grid grid-cols-3 gap-4">
        <ProjectCard />
        <ProjectCard />
        <ProjectCard />
      </div>
    </section>
  );
}