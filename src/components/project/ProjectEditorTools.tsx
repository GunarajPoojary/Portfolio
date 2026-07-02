import type { EditorTool } from "@/types";
import { ProjectGallery } from "@/components/project/ProjectGallery";

interface ProjectEditorToolsProps {
  tools: EditorTool[];
}

export function ProjectEditorTools({ tools }: ProjectEditorToolsProps) {
  return (
    <div className="flex flex-col gap-6">
      {tools.map((tool) => (
        <div key={tool.title} className="border-2 border-ink p-6 flex flex-col gap-4">
          <h3 className="text-[1.1rem]">{tool.title}</h3>

          {tool.description && (
            <p className="text-[0.9rem] text-muted-ink">{tool.description}</p>
          )}

          {tool.howToUse && (
            <div className="border border-ink p-4">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.05em] text-muted-ink mb-2">
                How to Use
              </p>
              <p className="text-[0.9rem] whitespace-pre-line text-muted-ink">
                {tool.howToUse.trim()}
              </p>
            </div>
          )}

          {(tool.screenshots?.length || tool.videos?.length) && (
            <ProjectGallery screenshots={tool.screenshots} videos={tool.videos} />
          )}
        </div>
      ))}
    </div>
  );
}
