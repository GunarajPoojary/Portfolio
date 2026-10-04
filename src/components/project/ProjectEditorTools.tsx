import type { EditorTool } from "@/types";
import { ProjectGallery } from "@/components/project/ProjectGallery";

export function ProjectEditorTools({ tools }: { tools: EditorTool[] }) {
  return (
    <div>
      {tools.map((tool) => (
        <div key={tool.title} className="tool">
          <h4>{tool.title}</h4>
          {tool.description && <p className="over2">{tool.description}</p>}

          {tool.howToUse && (
            <div className="howto sk hach">
              <b>How to use</b>
              {tool.howToUse.trim()}
            </div>
          )}

          <ProjectGallery screenshots={tool.screenshots} videos={tool.videos} />
        </div>
      ))}
    </div>
  );
}
