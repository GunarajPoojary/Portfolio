import Link from "next/link";
import Image from "next/image";
import { Chip } from "@/components/ui/Chip";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

// Cycle through gradient backgrounds for cards without a thumbnail
const gradients = [
  "linear-gradient(135deg,#1c2415,#0b0b0c 60%)",
  "linear-gradient(135deg,#241515,#0b0b0c 60%)",
  "linear-gradient(135deg,#15212a,#0b0b0c 60%)",
  "linear-gradient(135deg,#1f1c0e,#0b0b0c 60%)",
];

export function ProjectCard({ project }: ProjectCardProps) {
  const gradient = gradients[project.order % gradients.length];
  const initials = project.title
    .split(/[\s-]/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const startDate = project.duration?.start ?? "";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block text-[var(--ink)] group"
      style={{ transition: "transform .3s var(--ease)" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Thumbnail */}
      <div
        className="relative overflow-hidden rounded-[6px]"
        style={{
          aspectRatio: "16/9",
          clipPath: "polygon(0 0,100% 0,100% 90%,91% 100%,0 100%)",
          background: gradient,
          boxShadow: "0 10px 22px -14px rgba(11,11,12,.35)",
        }}
      >
        {project.thumbnail && !project.thumbnail.includes("placeholder") ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-contain"
          />
        ) : (
          <span
            className="absolute inset-0 flex items-center justify-center font-display text-[4.6rem]"
            style={{ color: "rgba(243,243,234,.18)" }}
            aria-hidden="true"
          >
            {initials}
          </span>
        )}

        {/* Initials badge */}
        <span className="absolute top-3.5 left-3.5 w-10 h-10 bg-[var(--black)] rounded-[5px] flex items-center justify-center font-display text-[.85rem] text-[var(--paper)] z-[2]">
          GP
        </span>

        {/* Status flag */}
        <span className="absolute top-3.5 right-3.5 z-[2] font-label font-bold tracking-[.05em] uppercase text-[.68rem] px-2.5 py-1 rounded-[3px] bg-[var(--accent)] text-[var(--black)]">
          {project.status}
        </span>
      </div>

      {/* Metadata */}
      <div className="pt-4">
        <div className="flex items-center gap-2.5 mb-2.5 flex-wrap">
          {startDate && (
            <span className="font-label font-bold text-[.92rem] text-[var(--ink)]">
              {startDate}
            </span>
          )}
          {project.roles[0] && (
            <span className="font-label font-bold tracking-[.04em] uppercase text-[.68rem] px-2 py-[.28rem] rounded-[3px] bg-[var(--ink)] text-[var(--paper)]">
              {project.roles[0]}
            </span>
          )}
        </div>

        <h3 className="font-sans font-semibold text-[1.04rem] leading-snug text-[var(--ink)] mb-2 uppercase tracking-normal">
          {project.title}
          {project.subtitle && ` — ${project.subtitle}`}
        </h3>

        <p className="font-label font-semibold tracking-[.03em] uppercase text-[.74rem] text-[var(--muted)] mb-2.5">
          {[...project.languages, project.engine].join(" · ")}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.genres?.map((g) => (
            <Chip key={g}>{g}</Chip>
          ))}
          {project.platforms.slice(0, 2).map((p) => (
            <Chip key={p.name}>{p.name}</Chip>
          ))}
        </div>

        <div className="flex gap-3.5 flex-wrap mt-3">
          {project.links?.repository?.github && (
            <span className="font-label font-bold tracking-[.04em] uppercase text-[.74rem] text-[var(--ink)] border-b-[1.5px] border-[var(--accent)] pb-px">
              Source →
            </span>
          )}
          {project.links?.playable?.itch && (
            <span className="font-label font-bold tracking-[.04em] uppercase text-[.74rem] text-[var(--ink)] border-b-[1.5px] border-[var(--accent)] pb-px">
              Play →
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
