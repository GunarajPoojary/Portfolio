import Image from "next/image";
import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectEditorTools({ project }: { project: Project }) {
  if (!project.editorTools || project.editorTools.length === 0) return null;

  return (
    <ProjectSection title="Editor Tools" num="07" pattern="light">
      {project.editorTools.map((tool) => (
        <RevealOnScroll key={tool.title} className="mb-16 last:mb-0">
          <h3
            className="font-display uppercase text-[var(--ink)] mb-4"
            style={{ fontSize: "clamp(1.4rem,3vw,2rem)" }}
          >
            {tool.title}
          </h3>

          {tool.description && (
            <p className="text-[var(--muted)] leading-[1.75] text-[.95rem] max-w-[640px] mb-6">
              {tool.description}
            </p>
          )}

          {tool.howToUse && (
            <div
              className="p-6 mb-6 rounded-[6px]"
              style={{
                background: "var(--paper-dim)",
                clipPath: "polygon(0 0,100% 0,100% 94%,98% 100%,0 100%)",
              }}
            >
              <h4 className="font-label font-bold tracking-[.08em] uppercase text-[.78rem] text-[var(--muted)] mb-3">
                How to Use
              </h4>
              <p className="text-[var(--ink)] leading-[1.75] text-[.92rem] whitespace-pre-line">
                {tool.howToUse.trim()}
              </p>
            </div>
          )}

          {tool.videos && tool.videos.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              {tool.videos.map((v, i) => (
                <div key={i} className="overflow-hidden rounded-[6px]">
                  {v.type === "youtube" ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${v.url}`}
                      title={v.title ?? `Video ${i + 1}`}
                      className="w-full aspect-video"
                      allowFullScreen
                    />
                  ) : (
                    <video src={v.url} controls className="w-full rounded-[6px]" />
                  )}
                  {v.title && (
                    <p className="font-label text-[.74rem] text-[var(--muted)] mt-2">{v.title}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {tool.screenshots && tool.screenshots.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tool.screenshots.map((s, i) => (
                <div key={i} className="overflow-hidden rounded-[6px]">
                  <div className="relative aspect-video bg-[var(--paper-dim)]">
                    <Image
                      src={s.image}
                      alt={s.caption ?? `Screenshot ${i + 1}`}
                      fill
                      className="object-contain"
                    />
                  </div>
                  {s.caption && (
                    <p className="font-label text-[.74rem] text-[var(--muted)] mt-2">{s.caption}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </RevealOnScroll>
      ))}
    </ProjectSection>
  );
}
