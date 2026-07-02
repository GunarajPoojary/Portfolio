import Image from "next/image";
import { ProjectSection } from "./ProjectSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { Project } from "@/types";

export function ProjectMedia({ project }: { project: Project }) {
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;
  const hasVideos = project.videos && project.videos.length > 0;
  if (!hasScreenshots && !hasVideos) return null;

  return (
    <ProjectSection title="Media" num="04" dark pattern="dark">
      {hasVideos && (
        <RevealOnScroll className="mb-10">
          <h4 className="font-label tracking-[.12em] uppercase text-[.82rem] text-[var(--accent)] mb-5">
            Videos
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {project.videos!.map((v, i) => (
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
                {(v.title || v.caption) && (
                  <p className="font-label text-[.74rem] text-[var(--muted-light)] mt-2">
                    {v.title ?? v.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </RevealOnScroll>
      )}

      {hasScreenshots && (
        <RevealOnScroll>
          <h4 className="font-label tracking-[.12em] uppercase text-[.82rem] text-[var(--accent)] mb-5">
            Screenshots
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.screenshots!.map((s, i) => (
              <div key={i} className="overflow-hidden rounded-[6px]">
                <div className="relative aspect-video bg-[rgba(243,243,234,.06)]">
                  <Image
                    src={s.image}
                    alt={s.caption ?? `Screenshot ${i + 1}`}
                    fill
                    className="object-contain"
                  />
                </div>
                {s.caption && (
                  <p className="font-label text-[.74rem] text-[var(--muted-light)] mt-2">
                    {s.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </RevealOnScroll>
      )}
    </ProjectSection>
  );
}
