import Image from "next/image";
import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectEditorTools({ project }: { project: Project }) {
  if (!project.editorTools || project.editorTools.length === 0) return null;

  return (
    <ProjectSection title="Editor Tools" num="07">
      {project.editorTools.map((tool) => (
        <RevealOnScroll key={tool.title} className="mb-16 last:mb-0">
          <h3 className="font-display uppercase mb-4" style={{ fontSize: "clamp(1.3rem,2.6vw,1.8rem)" }}>
            {tool.title}
          </h3>

          {tool.description && (
            <p className="text-[var(--muted-light)] leading-[1.75] text-[.92rem] max-w-[640px] mb-6">{tool.description}</p>
          )}

          {tool.howToUse && (
            <div className="border border-[var(--line-strong)] p-6 mb-6">
              <h4 className="font-label tracking-[.08em] uppercase text-[.74rem] text-[var(--muted)] mb-3">How to Use</h4>
              <p className="leading-[1.75] text-[.9rem] whitespace-pre-line">{tool.howToUse.trim()}</p>
            </div>
          )}

          {tool.videos && tool.videos.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              {tool.videos.map((v, i) => (
                <div key={i} className="border border-[var(--line-strong)]">
                  {v.type === "youtube" ? (
                    <iframe src={`https://www.youtube.com/embed/${v.url}`} title={v.title ?? `Video ${i + 1}`} className="w-full aspect-video" allowFullScreen />
                  ) : (
                    <video src={v.url} controls className="w-full" />
                  )}
                  {v.title && <p className="font-label text-[.72rem] text-[var(--muted)] p-2">{v.title}</p>}
                </div>
              ))}
            </div>
          )}

          {tool.screenshots && tool.screenshots.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tool.screenshots.map((s, i) => (
                <div key={i} className="border border-[var(--line-strong)]">
                  <div className="relative aspect-video">
                    <Image src={s.image} alt={s.caption ?? `Screenshot ${i + 1}`} fill className="object-contain" />
                  </div>
                  {s.caption && <p className="font-label text-[.72rem] text-[var(--muted)] p-2">{s.caption}</p>}
                </div>
              ))}
            </div>
          )}
        </RevealOnScroll>
      ))}
    </ProjectSection>
  );
}