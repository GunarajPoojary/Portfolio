import Image from "next/image";
import { author } from "@/data/author";
import { skills } from "@/data/skills";
import { SectionWrap } from "@/components/layout/SectionWrap";
import { Tag } from "@/components/ui/Tag";

export function About() {
  return (
    <SectionWrap id="bio" title="Bio" icon="face">
      <div className="about">
        <figure className="me">
          <div className="portrait sk">
            <Image
              src={author.avatar}
              alt={author.name}
              width={340}
              height={425}
              priority={false}
            />
          </div>
          <figcaption>
            <strong>{author.name}</strong>
            <span>{author.title}</span>
          </figcaption>
        </figure>

        <div className="abt">
          <p>{author.bio}</p>

          <h3 className="sh">Skills</h3>
          {skills.map((group) => (
            <div className="sg" key={group.category}>
              <h4>{group.category}</h4>
              <div className="pills">
                {group.skills.map((s) => (
                  <Tag key={s.name}>{s.name}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}
