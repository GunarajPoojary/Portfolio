import { author } from "@/data/author";
import { getFeaturedProjects } from "@/lib/projects";
import { Pill, PillArrow } from "@/components/ui/Pill";

export function Hero() {
  const featured = getFeaturedProjects().slice(0, 4);

  return (
    <section
      id="home"
      data-index="00"
      className="bg-[var(--black)] text-[var(--paper)] bg-pattern-dark relative overflow-hidden flex flex-col min-h-[92vh]"
      style={{ paddingTop: "var(--nav-h)" }}
    >
      {/* Diagonal acid-lime accent panel */}
      <div
        className="absolute top-0 right-0 w-[46%] h-full bg-[var(--accent)] z-0"
        style={{ clipPath: "polygon(38% 0,100% 0,100% 100%,8% 100%)" }}
        aria-hidden="true"
      />

      {/* Halftone dots over the accent panel — ZZZ signature texture */}
      <div
        className="absolute top-0 right-0 w-[46%] h-full z-0 pointer-events-none"
        style={{
          clipPath: "polygon(38% 0,100% 0,100% 100%,8% 100%)",
          backgroundImage:
            "radial-gradient(oklch(0.14 0.01 260 / 22%) 1.6px, transparent 1.6px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {/* Diagonal grid lines */}
      <div
        className="absolute inset-0 z-0 opacity-[.05] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--paper) 0 1px, transparent 1px 38px)",
        }}
        aria-hidden="true"
      />

      {/* Ghost hollow number */}
      <span
        className="absolute right-[-1.5rem] bottom-[-3.2rem] font-display text-outline-paper z-[1] pointer-events-none select-none leading-[.8]"
        style={{ fontSize: "clamp(7rem,22vw,15rem)" }}
        aria-hidden="true"
      >
        00
      </span>

      {/* Main content */}
      <div className="relative z-[2] flex-1 flex items-center py-12">
        <div className="max-w-[var(--container)] mx-auto px-7 w-full">
          <div className="max-w-[680px]">
            <p className="eyebrow text-[var(--accent)] mb-2">
              Portfolio — {author.title}
            </p>

            <h1
              className="font-display text-[var(--paper)] my-4 uppercase glitch"
              style={{ fontSize: "clamp(3.6rem,9vw,7.2rem)", lineHeight: 0.92 }}
            >
              {author.name.split(" ").map((word, i) => (
                <span
                  key={i}
                  className={`block ${i > 0 ? "text-[var(--accent)]" : ""}`}
                >
                  {word.toUpperCase()}
                </span>
              ))}
            </h1>

            <p
              className="text-[var(--muted-light)] leading-relaxed mb-7 max-w-[520px]"
              style={{ fontSize: "1.08rem" }}
            >
              {author.bio}
            </p>

            <p className="flex items-center gap-2 font-label font-semibold tracking-[.04em] uppercase text-[.82rem] text-[var(--paper)] mb-8">
              <span className="status-dot" />
              Available for new projects
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <Pill href="/#projects" variant="accent" className="group">
                View Projects <PillArrow />
              </Pill>
              <Pill
                href="/#contact"
                variant="outline"
                className="border-[var(--line-dark)] text-[var(--paper)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Get in Touch <PillArrow />
              </Pill>
              {author.resumeUrl && (
                <Pill href={author.resumeUrl} variant="dark" external>
                  Resume ↓
                </Pill>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Featured project strip */}
      {featured.length > 0 && (
        <div className="relative z-[2] border-t border-[var(--line-dark)] bg-[rgba(0,0,0,.35)]">
          <div className="max-w-[var(--container)] mx-auto px-7 flex items-center gap-5 py-4 flex-wrap">
            <span className="font-label font-bold tracking-[.14em] uppercase text-[.74rem] text-[var(--accent)] flex-shrink-0">
              {"// Featured"}
            </span>
            <div className="flex gap-2 flex-wrap">
              {featured.map((project) => (
                <a
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="font-label font-bold text-[.82rem] tracking-[.04em] border border-[var(--line-dark)] px-4 py-2 text-[var(--muted-light)] transition-all duration-200 hover:text-[var(--black)] hover:bg-[var(--accent)] hover:border-[var(--accent)] [clip-path:polygon(6%_0,100%_0,94%_100%,0_100%)]"
                >
                  {project.title.slice(0, 12)}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ZZZ hazard tape divider */}
      <div className="hazard-strip relative z-[2]" aria-hidden="true" />
    </section>
  );
}
