import { experience } from "@/data/experience";
import { SectionWrap } from "@/components/layout/SectionWrap";
import { Tag } from "@/components/ui/Tag";

export function Experience() {
  if (experience.length === 0) return null;

  return (
    <SectionWrap id="experience" title="Experience" icon="bag">
      <div className="xp">
        {experience.map((job, i) => (
          <article
            key={`${job.company}-${job.role}-${i}`}
            className={`job sk${job.current ? " now" : ""}`}
          >
            <div className="jh">
              <h3>{job.role}</h3>
              <span className="when mono">{job.period}</span>
            </div>
            <p className="co">{job.company}</p>
            <ul>
              {job.highlights.map((h, j) => (
                <li key={j}>{h}</li>
              ))}
            </ul>
            <div className="pills">
              {job.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrap>
  );
}
