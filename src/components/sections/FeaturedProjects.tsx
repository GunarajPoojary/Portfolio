interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  status: string;
}

function ProjectCard({ title, tags, description, status }: ProjectCardProps) {
  return (
    <div className="border p-4 space-y-3">
      <div className="flex justify-between items-start">
        <p className="font-semibold">{title}</p>
        <span className="border px-2 py-0.5 text-xs">{status}</span>
      </div>

      <p className="text-sm text-muted-foreground">{description}</p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="border px-2 py-0.5 text-xs">
            {tag}
          </span>
        ))}
      </div>

      <div className="h-28 border flex items-center justify-center text-xs text-muted-foreground">
        [ Screenshot / Video Placeholder ]
      </div>

      <button className="border px-3 py-1 text-sm w-full">View Project</button>
    </div>
  );
}

const projects = [
  {
    title: "Project Alpha",
    tags: ["Unity", "C#", "AI"],
    description:
      "A third-person action game featuring a custom behaviour tree AI and dynamic combat system.",
    status: "Completed",
  },
  {
    title: "Project Beta",
    tags: ["Unreal", "C++", "Procedural"],
    description:
      "Procedurally generated dungeon crawler with physics-driven interactions and emergent gameplay.",
    status: "In Progress",
  },
  {
    title: "Project Gamma",
    tags: ["Unity", "C#", "Multiplayer"],
    description:
      "Real-time multiplayer prototype exploring netcode, lag compensation, and client prediction.",
    status: "Prototype",
  },
];

export function FeaturedProjects() {
  return (
    <section className="border p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h2>Featured Projects</h2>
        <button className="border px-4 py-2 text-sm">View All</button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
