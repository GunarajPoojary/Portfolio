import { Section } from "@/components/ui/Section";
import { ScreenshotGrid, VideoGrid } from "@/components/project/MediaGrid";
import type { Project } from "@/types";

export function ProjectMedia({ project }: { project: Project }) {
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;
  const hasVideos = project.videos && project.videos.length > 0;

  return (
    <>
      {hasScreenshots && (
        <Section title="Screenshots">
          <ScreenshotGrid screenshots={project.screenshots} />
        </Section>
      )}

      {hasVideos && (
        <Section title="Videos">
          <VideoGrid videos={project.videos} />
        </Section>
      )}
    </>
  );
}
