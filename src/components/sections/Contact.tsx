import { author } from "@/data/author";
import { Section } from "@/components/ui/Section";
import { Pill } from "@/components/ui/Pill";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Contact() {
  return (
    <Section
      id="contact"
      data-index="04"
      dark
      pattern="dark"
      cornerSlice="accent"
      className="py-28"
    >
      <div className="max-w-[var(--container)] mx-auto px-7">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-14 border-b border-[var(--line-dark)]">
          <RevealOnScroll>
            <h3
              className="font-display uppercase text-[var(--paper)] mb-3"
              style={{ fontSize: "clamp(1.7rem,3vw,2.3rem)" }}
            >
              Let&apos;s build <span className="text-[var(--accent)]">something</span>
            </h3>
            <p className="text-[var(--muted-light)] leading-relaxed max-w-[420px] text-[.95rem]">
              Open to full-time roles, contract gameplay work, and the
              occasional jam team. Reach out with a project or a question.
            </p>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${author.email}`}
                className="flex items-center gap-3 text-[var(--paper)] group"
              >
                <span className="font-label font-bold tracking-[.05em] uppercase text-[.82rem] text-[var(--muted-light)] group-hover:text-[var(--accent)] transition-colors">
                  Email
                </span>
                <span className="text-[var(--paper)] group-hover:text-[var(--accent)] transition-colors">
                  {author.email}
                </span>
              </a>

              <div className="flex flex-wrap gap-3 mt-2">
                {author.socials.map((social) => (
                  <Pill
                    key={social.label}
                    href={social.href}
                    variant="dark"
                    external
                    className="border border-[var(--line-dark)]"
                  >
                    {social.label} →
                  </Pill>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </Section>
  );
}
