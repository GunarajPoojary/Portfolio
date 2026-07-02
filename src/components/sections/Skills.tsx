import { skills } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { TagLabel } from "@/components/ui/TagLabel";
import { Chip } from "@/components/ui/Chip";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Skills() {
  return (
<<<<<<< Updated upstream
    <Section id="skills" data-index="03" pattern="light" cornerSlice="dark" className="py-28">
      <div className="max-w-[var(--container)] mx-auto px-7">
        <RevealOnScroll className="mb-10">
          <TagLabel word="Skills" num="03" />
          <h2 className="section-title text-[var(--ink)]">What I bring to a team</h2>
          <p className="text-[var(--muted)] leading-relaxed max-w-[560px] mt-2">
            Core technologies and the tools I rely on day to day.
          </p>
        </RevealOnScroll>
=======
    <Section id="skills" index="03" className="py-24">
      <RevealOnScroll className="mb-10">
        <TagLabel word="Skills" num="03" />
        <h2 className="section-title">What I bring to a team</h2>
      </RevealOnScroll>
>>>>>>> Stashed changes

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((category) => (
          <RevealOnScroll key={category.category}>
            <div className="border border-[var(--line-strong)] p-6 h-full">
              <h4 className="font-label tracking-[.1em] uppercase text-[.78rem] text-[var(--muted)] mb-4">
                {category.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => <Chip key={skill.name}>{skill.name}</Chip>)}
              </div>
<<<<<<< Updated upstream
            ))}
          </RevealOnScroll>

          {/* Right: dark skill card */}
          <RevealOnScroll>
            <div
              className="bg-[var(--black)] text-[var(--paper)] rounded-[8px] p-8"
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
                      <span className="font-semibold text-[.95rem]">{skill.name}</span>
                    </div>
                  ))}
                </div>
              ))}
=======
>>>>>>> Stashed changes
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}