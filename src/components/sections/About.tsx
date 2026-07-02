import Image from "next/image";
import { author } from "@/data/author";
import { getProjects } from "@/lib/projects";
import { getSkillStamps } from "@/lib/skills";
import { SectionWrap } from "@/components/layout/SectionWrap";
import { Tag } from "@/components/ui/Tag";

export function About() {
  const stamps = getSkillStamps(6);
  const shippedCount = getProjects().filter((p) => p.status === "Released").length;

  return (
    <SectionWrap id="about" label="About" title="Who's Building This">
      <div className="grid grid-cols-[200px_1fr] max-[640px]:grid-cols-1 gap-10 items-start">
        <div className="w-full aspect-square border-2 border-ink overflow-hidden">
          <Image
            src={author.avatar}
            alt={author.name}
            width={200}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <p className="mb-4">{author.bio}</p>
          <p className="mb-4">{author.heroSubtitle}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {stamps.map((stamp) => (
              <Tag key={stamp}>{stamp}</Tag>
            ))}
            <Tag>{shippedCount} Projects Shipped</Tag>
          </div>
        </div>
      </div>
    </SectionWrap>
  );
}
