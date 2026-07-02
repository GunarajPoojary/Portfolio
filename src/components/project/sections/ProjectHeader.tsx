import Image from "next/image"
import Link from "next/link"
import { Chip } from "@/components/ui/Chip"
import { Pill, PillArrow } from "@/components/ui/Pill"
import { FilmStrip } from "@/components/ui/FilmStrip"
import type { Project } from "@/types"

export function ProjectHeader({ project }: { project: Project }) {
  return (
    <div
      className="relative flex flex-col overflow-hidden bg-[var(--black)] text-[var(--paper)]"
      style={{ paddingTop: "var(--nav-h)" }}
    >
      {/* Diagonal accent panel */}
      <div
        className="absolute top-0 right-0 z-0 h-full w-[40%] bg-[var(--accent)] opacity-[.96]"
        style={{ clipPath: "polygon(42% 0,100% 0,100% 100%,10% 100%)" }}
        aria-hidden="true"
      />

      {/* Grid lines */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg,var(--paper) 0 1px,transparent 1px 38px)",
        }}
        aria-hidden="true"
      />

      {/* Ghost number */}
      <span
        className="pointer-events-none absolute right-[-1rem] bottom-[-2rem] z-[1] select-none font-display leading-[.8] text-[var(--paper)]"
        style={{ fontSize: "clamp(6rem,18vw,12rem)", opacity: 0.05 }}
        aria-hidden="true"
      >
        {String(project.order).padStart(2, "0")}
      </span>

      {/* Main content */}
      <div className="relative z-[2] flex-1 py-16">
        <div className="mx-auto max-w-[var(--container)] px-7">
          {/* Back link */}
          <Link
            href="/#projects"
            className="font-label mb-8 inline-flex items-center gap-2 text-[.78rem] font-semibold tracking-[.05em] uppercase text-[var(--muted-light)] transition-colors hover:text-[var(--accent)]"
          >
            {"← Back to Projects"}
          </Link>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-[680px]">
              {/* Eyebrow */}
              <p className="eyebrow mb-3 text-[var(--accent)]">
                {project.projectType} · {project.engine}
              </p>

              <h1
                className="mb-4 font-display uppercase text-[var(--paper)]"
                style={{ fontSize: "clamp(2.4rem,6vw,4.8rem)", lineHeight: 0.92 }}
              >
                {project.title}
              </h1>

              {project.subtitle && (
                <p className="mb-6 leading-relaxed text-[var(--muted-light)]" style={{ fontSize: "1.05rem" }}>
                  {project.subtitle}
                </p>
              )}

              {/* Meta row */}
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="font-label rounded-[3px] bg-[var(--accent)] px-3 py-1.5 text-[.68rem] font-bold tracking-[.05em] uppercase text-[var(--black)]">
                  {project.status}
                </span>

                {project.duration?.start && (
                  <span className="font-label text-[.88rem] font-bold text-[var(--muted-light)]">
                    {project.duration.start}
                    {project.duration.end ? ` — ${project.duration.end}` : " — Present"}
                  </span>
                )}

                {project.genres?.map((g) => (
                  <Chip key={g} className="border-[var(--line-dark)] text-[var(--muted-light)]">
                    {g}
                  </Chip>
                ))}
                {project.platforms.map((p) => (
                  <Chip key={p.name} className="border-[var(--line-dark)] text-[var(--muted-light)]">
                    {p.name}
                  </Chip>
                ))}
              </div>

              {/* CTA row */}
              <div className="flex flex-wrap gap-3">
                {project.links?.repository?.github && (
                  <Pill href={project.links.repository.github} variant="accent" external className="group">
                    GitHub <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.itch && (
                  <Pill
                    href={project.links.playable.itch}
                    variant="dark"
                    external
                    className="group border border-[var(--line-dark)]"
                  >
                    itch.io <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.steam && (
                  <Pill
                    href={project.links.playable.steam}
                    variant="dark"
                    external
                    className="group border border-[var(--line-dark)]"
                  >
                    Steam <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.googlePlay && (
                  <Pill
                    href={project.links.playable.googlePlay}
                    variant="dark"
                    external
                    className="group border border-[var(--line-dark)]"
                  >
                    Google Play <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.website && (
                  <Pill
                    href={project.links.playable.website}
                    variant="dark"
                    external
                    className="group border border-[var(--line-dark)]"
                  >
                    Website <PillArrow />
                  </Pill>
                )}
              </div>

              {project.disclaimer && (
                <p className="mt-5 border-t border-[var(--line-dark)] pt-4 text-[.78rem] text-[var(--muted)]">
                  {project.disclaimer}
                </p>
              )}
            </div>

            {/* Cover image */}
            {project.cover && (
              <div
                className="relative w-full flex-shrink-0 overflow-hidden rounded-[6px] lg:w-[360px]"
                style={{
                  aspectRatio: "16/9",
                  background: "linear-gradient(135deg,#1c2415,#0b0b0c 60%)",
                  clipPath: "polygon(0 0,100% 0,100% 92%,91% 100%,0 100%)",
                }}
              >
                <Image
                  src={project.cover || "/placeholder.svg"}
                  alt={`${project.title} cover`}
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <FilmStrip />
    </div>
  )
}
