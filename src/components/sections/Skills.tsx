import { skills } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { TagLabel } from "@/components/ui/TagLabel";
import { Chip } from "@/components/ui/Chip";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Skills() {
  // Split categories: first two in left column with chips, rest in the dark card
  const chipCategories = skills.slice(0, 2);
  const cardCategories = skills.slice(2);

  return (
    <Section
      id="skills"
      data-index="03"
      pattern="light"
      cornerSlice="dark"
      className="py-28"
    >
      <div className="max-w-[var(--container)] mx-auto px-7">
        <RevealOnScroll className="mb-10">
          <TagLabel word="Skills" num="03" />
          <h2 className="section-title text-[var(--ink)]">
            What I bring to a team
          </h2>
          <p className="text-[var(--muted)] leading-relaxed max-w-[560px] mt-2">
            Core technologies and the tools I rely on day to day.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16">
          {/* Left: chip categories */}
          <RevealOnScroll>
            {chipCategories.map((category) => (
              <div key={category.category} className="mb-8">
                <h4 className="font-label tracking-[.12em] uppercase text-[.82rem] text-[var(--muted)] mb-4">
                  {category.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Chip key={skill.name}>{skill.name}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </RevealOnScroll>

          {/* Right: dark skill card */}
          <RevealOnScroll>
            <div
              className="bg-[var(--black)] text-[var(--paper)] p-8 shadow-[8px_8px_0_0_var(--accent)]"
              style={{ clipPath: "polygon(0 0,100% 0,100% 92%,90% 100%,0 100%)" }}
            >
              {cardCategories.map((category) => (
                <div key={category.category} className="mb-6 last:mb-0">
                  <h4 className="font-label tracking-[.12em] uppercase text-[.82rem] text-[var(--accent)] mb-4">
                    {category.category}
                  </h4>
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex justify-between items-center py-3 border-b border-[var(--line-dark)] last:border-0 font-label"
                    >
                      <span className="font-semibold text-[.95rem]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </Section>
  );
}
