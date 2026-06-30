import { Section } from "@/components/ui/Section";
import { ScreenshotGrid, VideoGrid } from "@/components/project/MediaGrid";
import type { Project } from "@/types";

export function ProjectEditorTools({ project }: { project: Project }) {
  if (!project.editorTools || project.editorTools.length === 0) return null;

  return (
    <Section title="Editor Tools" className="space-y-6">
      {project.editorTools.map((tool) => (
        <div key={tool.title} className="border p-6 space-y-4">
          <h3>{tool.title}</h3>

          {tool.description && <p className="text-sm">{tool.description}</p>}

          {tool.howToUse && (
            <div className="border p-4 space-y-1">
              <p className="text-sm text-muted-foreground">How to Use</p>
              <p className="text-sm whitespace-pre-line">{tool.howToUse.trim()}</p>
            </div>
          )}

          {tool.screenshots && tool.screenshots.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Screenshots</p>
              <ScreenshotGrid screenshots={tool.screenshots} />
            </div>
          )}

          {tool.videos && tool.videos.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Videos</p>
              <VideoGrid videos={tool.videos} />
            </div>
          )}
        </div>
      ))}
    </Section>
  );
}
