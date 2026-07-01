import { author } from "@/data/author";
import { getFeaturedProjects } from "@/lib/projects";
import { Pill, PillArrow } from "@/components/ui/Pill";
import { FilmStrip } from "@/components/ui/FilmStrip";

export function Hero() {
  const featured = getFeaturedProjects().slice(0, 4);

  return (
    <section
      id="home"
      data-index="00"
      className="bg-[var(--black)] text-[var(--paper)] relative overflow-hidden flex flex-col min-h-[92vh]"
      style={{ paddingTop: "var(--nav-h)" }}
    >
      {/* Diagonal orange accent panel */}
      <div
        className="absolute top-0 right-0 w-[46%] h-full bg-[var(--accent)] z-0"
        style={{ clipPath: "polygon(38% 0,100% 0,100% 100%,8% 100%)" }}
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

      {/* Ghost number */}
      <span
        className="absolute right-[-1.5rem] bottom-[-3.2rem] font-display text-[var(--paper)] z-[1] pointer-events-none select-none leading-[.8]"
        style={{ fontSize: "clamp(7rem,22vw,15rem)", opacity: 0.06 }}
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
              className="font-display text-[var(--paper)] my-4 uppercase"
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
              <Pill href="/#contact" variant="outline" className="border-[var(--line-dark)] text-[var(--paper)] hover:border-[var(--accent)] hover:text-[var(--accent)]">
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
            <span className="font-label font-bold tracking-[.14em] uppercase text-[.74rem] text-[var(--muted-light)] flex-shrink-0">
              Featured
            </span>
            <div className="flex gap-2 flex-wrap">
              {featured.map((project) => (
                <a
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="font-label font-bold text-[.82rem] tracking-[.04em] border border-[var(--line-dark)] rounded-lg px-4 py-2 text-[var(--muted-light)] transition-all duration-200 hover:text-[var(--paper)] hover:border-[var(--paper)]"
                >
                  {project.title.slice(0, 12)}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <FilmStrip />
    </section>
  );
}
