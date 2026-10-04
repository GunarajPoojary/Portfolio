import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

export function ProjectInfoGrid({ project }: { project: Project }) {
  const arch = project.architecture;
  const hasArch = !!arch && ((arch.principles?.length ?? 0) + (arch.patterns?.length ?? 0) > 0);

  return (
    <div className={hasArch ? "cols" : undefined}>
      <div>
        <h4>Stack</h4>
        <div className="chips">
          <Tag bold>{project.engine}</Tag>
          {project.languages.map((l) => (
            <Tag bold key={l}>
              {l}
            </Tag>
          ))}
          {project.technologies.map((t) => (
            <Tag bold key={t.name}>
              {t.name}
            </Tag>
          ))}
        </div>
      </div>

      {hasArch && arch && (
        <div>
          <h4>Architecture</h4>
          <div className="chips">
            {arch.principles?.map((p) => (
              <Tag bold key={p}>
                {p}
              </Tag>
            ))}
            {arch.patterns?.map((p) => (
              <Tag bold key={p}>
                {p}
              </Tag>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
