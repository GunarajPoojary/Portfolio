import Image from "next/image";
import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import { Pill, PillArrow } from "@/components/ui/Pill";
import { FilmStrip } from "@/components/ui/FilmStrip";
import type { Project } from "@/types";

export function ProjectHeader({ project }: { project: Project }) {
  const initials = project.title
    .split(/[\s-]/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="bg-[var(--black)] text-[var(--paper)] relative overflow-hidden flex flex-col"
      style={{ paddingTop: "var(--nav-h)" }}
    >
      {/* Diagonal accent panel */}
      <div
        className="absolute top-0 right-0 w-[40%] h-full bg-[var(--accent)] z-0 opacity-[.96]"
        style={{ clipPath: "polygon(42% 0,100% 0,100% 100%,10% 100%)" }}
        aria-hidden="true"
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 z-0 opacity-[.04] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg,var(--paper) 0 1px,transparent 1px 38px)",
        }}
        aria-hidden="true"
      />

      {/* Ghost number */}
      <span
        className="absolute right-[-1rem] bottom-[-2rem] font-display z-[1] pointer-events-none select-none leading-[.8] text-[var(--paper)]"
        style={{ fontSize: "clamp(6rem,18vw,12rem)", opacity: 0.05 }}
        aria-hidden="true"
      >
        {String(project.order).padStart(2, "0")}
      </span>

      {/* Main content */}
      <div className="relative z-[2] flex-1 py-16">
        <div className="max-w-[var(--container)] mx-auto px-7">
          {/* Back link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-label font-semibold tracking-[.05em] uppercase text-[.78rem] text-[var(--muted-light)] hover:text-[var(--accent)] transition-colors mb-8"
          >
            ← Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-start">
            <div className="max-w-[680px]">
              {/* Eyebrow */}
              <p className="eyebrow text-[var(--accent)] mb-3">
                {project.projectType} · {project.engine}
              </p>

              <h1
                className="font-display text-[var(--paper)] uppercase mb-4"
                style={{ fontSize: "clamp(2.4rem,6vw,4.8rem)", lineHeight: 0.92 }}
              >
                {project.title}
              </h1>

              {project.subtitle && (
                <p
                  className="text-[var(--muted-light)] leading-relaxed mb-6"
                  style={{ fontSize: "1.05rem" }}
                >
                  {project.subtitle}
                </p>
              )}

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span
                  className="font-label font-bold tracking-[.05em] uppercase text-[.68rem] px-3 py-1.5 rounded-[3px] bg-[var(--accent)] text-[var(--black)]"
                >
                  {project.status}
                </span>

                {project.duration?.start && (
                  <span className="font-label font-bold text-[.88rem] text-[var(--muted-light)]">
                    {project.duration.start}
                    {project.duration.end ? ` — ${project.duration.end}` : " — Present"}
                  </span>
                )}

                {project.genres?.map((g) => (
                  <Chip key={g} className="border-[var(--line-dark)] text-[var(--muted-light)]">{g}</Chip>
                ))}
                {project.platforms.map((p) => (
                  <Chip key={p.name} className="border-[var(--line-dark)] text-[var(--muted-light)]">{p.name}</Chip>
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
                  <Pill href={project.links.playable.itch} variant="dark" external className="group border border-[var(--line-dark)]">
                    itch.io <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.steam && (
                  <Pill href={project.links.playable.steam} variant="dark" external className="group border border-[var(--line-dark)]">
                    Steam <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.googlePlay && (
                  <Pill href={project.links.playable.googlePlay} variant="dark" external className="group border border-[var(--line-dark)]">
                    Google Play <PillArrow />
                  </Pill>
                )}
                {project.links?.playable?.website && (
                  <Pill href={project.links.playable.website} variant="dark" external className="group border border-[var(--line-dark)]">
                    Website <PillArrow />
                  </Pill>
                )}
              </div>

              {project.disclaimer && (
                <p className="mt-5 text-[.78rem] text-[var(--muted)] border-t border-[var(--line-dark)] pt-4">
                  {project.disclaimer}
                </p>
              )}
            </div>

            {/* Cover image */}
            {project.cover && (
              <div
                className="relative overflow-hidden rounded-[6px] w-full lg:w-[360px] flex-shrink-0"
                style={{
                  aspectRatio: "16/9",
                  background: "linear-gradient(135deg,#1c2415,#0b0b0c 60%)",
                  clipPath: "polygon(0 0,100% 0,100% 92%,91% 100%,0 100%)",
                }}
              >
                <Image
                  src={project.cover}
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
  );
}
