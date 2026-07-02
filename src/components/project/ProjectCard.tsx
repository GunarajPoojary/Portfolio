import Link from "next/link"
import Image from "next/image"
import { Chip } from "@/components/ui/Chip"
import type { Project } from "@/types"

interface ProjectCardProps {
  project: Project
}

// Cycle through gradient backgrounds for cards without a thumbnail
const gradients = [
  "linear-gradient(135deg,#1c2415,#0b0b0c 60%)",
  "linear-gradient(135deg,#241515,#0b0b0c 60%)",
  "linear-gradient(135deg,#15212a,#0b0b0c 60%)",
  "linear-gradient(135deg,#1f1c0e,#0b0b0c 60%)",
]

export function ProjectCard({ project }: ProjectCardProps) {
  const gradient = gradients[project.order % gradients.length]
  const initials = project.title
    .split(/[\s-]/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()

  const startDate = project.duration?.start ?? ""

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block text-[var(--ink)] transition-transform duration-300 hover:-translate-y-[5px]"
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
          <Image src={project.thumbnail || "/placeholder.svg"} alt={project.title} fill className="object-contain" />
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
        <span className="absolute top-3.5 left-3.5 z-[2] flex h-10 w-10 items-center justify-center rounded-[5px] bg-[var(--black)] font-display text-[.85rem] text-[var(--paper)]">
          GP
        </span>

        {/* Status flag */}
        <span className="font-label absolute top-3.5 right-3.5 z-[2] rounded-[3px] bg-[var(--accent)] px-2.5 py-1 text-[.68rem] font-bold tracking-[.05em] uppercase text-[var(--black)]">
          {project.status}
        </span>
      </div>

      {/* Metadata */}
      <div className="pt-4">
        <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
          {startDate && <span className="font-label text-[.92rem] font-bold text-[var(--ink)]">{startDate}</span>}
          {project.roles[0] && (
            <span className="font-label rounded-[3px] bg-[var(--ink)] px-2 py-[.28rem] text-[.68rem] font-bold tracking-[.04em] uppercase text-[var(--paper)]">
              {project.roles[0]}
            </span>
          )}
        </div>

        <h3 className="mb-2 font-sans text-[1.04rem] font-semibold uppercase leading-snug tracking-normal text-[var(--ink)]">
          {project.title}
          {project.subtitle && ` — ${project.subtitle}`}
        </h3>

        <p className="font-label mb-2.5 text-[.74rem] font-semibold tracking-[.03em] uppercase text-[var(--muted)]">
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

        <div className="mt-3 flex flex-wrap gap-3.5">
          {project.links?.repository?.github && (
            <span className="font-label border-b-[1.5px] border-[var(--accent)] pb-px text-[.74rem] font-bold tracking-[.04em] uppercase text-[var(--ink)]">
              {"Source →"}
            </span>
          )}
          {project.links?.playable?.itch && (
            <span className="font-label border-b-[1.5px] border-[var(--accent)] pb-px text-[.74rem] font-bold tracking-[.04em] uppercase text-[var(--ink)]">
              {"Play →"}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
