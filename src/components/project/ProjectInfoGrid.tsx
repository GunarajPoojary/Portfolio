import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

interface ProjectInfoGridProps {
  project: Project;
}

interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
}

function InfoBox({ title, children }: InfoBoxProps) {
  return (
    <div>
      <h4 className="text-[0.95rem] mb-[0.9rem]">{title}</h4>
      {children}
    </div>
  );
}

export function ProjectInfoGrid({ project }: ProjectInfoGridProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8">
      <InfoBox title="Technology">
        <div className="flex flex-wrap gap-[0.4rem]">
          <Tag>{project.engine}</Tag>
          {project.languages.map((lang) => (
            <Tag key={lang}>{lang}</Tag>
          ))}
          {project.technologies.map((tech) => (
            <Tag key={tech.name}>{tech.name}</Tag>
          ))}
        </div>
      </InfoBox>

      {project.architecture && (
        <InfoBox title="Architecture">
          <div className="flex flex-wrap gap-[0.4rem]">
            {project.architecture.principles?.map((p) => (
              <Tag key={p}>{p}</Tag>
            ))}
            {project.architecture.patterns?.map((p) => (
              <Tag key={p}>{p}</Tag>
            ))}
          </div>
        </InfoBox>
      )}
    </div>
  );
}
