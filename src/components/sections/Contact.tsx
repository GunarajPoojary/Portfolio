import { author } from "@/data/author";
import { Section } from "@/components/ui/Section";
<<<<<<< Updated upstream
import { Pill, PillArrow } from "@/components/ui/Pill";
=======
import { TagLabel } from "@/components/ui/TagLabel";
>>>>>>> Stashed changes
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Contact() {
  return (
<<<<<<< Updated upstream
    <Section id="contact" data-index="04" dark pattern="dark" cornerSlice="accent" className="py-28">
      <div className="max-w-[var(--container)] mx-auto px-7">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-14 border-b border-[var(--line-dark)]">
          <RevealOnScroll>
            <h3
              className="font-display uppercase text-[var(--paper)] mb-3"
              style={{ fontSize: "clamp(1.7rem,3vw,2.3rem)" }}
            >
              Let&apos;s build something
            </h3>
            <p className="text-[var(--muted-light)] leading-relaxed max-w-[420px] text-[.95rem]">
              Open to full-time roles, contract gameplay work, and the occasional jam team.
              Reach out with a project or a question.
            </p>
          </RevealOnScroll>
=======
    <Section id="contact" index="04" className="py-24">
      <RevealOnScroll className="mb-10"><TagLabel word="Contact" num="04" /></RevealOnScroll>
>>>>>>> Stashed changes

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {author.socials.map((social) => (
          <RevealOnScroll key={social.label}>
            <a href={social.href} target="_blank" rel="noopener noreferrer"
               className="block text-center border border-[var(--line-strong)] py-10 transition-colors hover:bg-[var(--paper)] hover:text-[var(--black)]">
              <span className="block font-label tracking-[.15em] uppercase text-[.68rem] opacity-60 mb-2">{social.label}</span>
            </a>
          </RevealOnScroll>
        ))}
        <RevealOnScroll>
          <a href={`mailto:${author.email}`}
             className="block text-center border border-[var(--line-strong)] py-10 transition-colors hover:bg-[var(--paper)] hover:text-[var(--black)]">
            <span className="block font-label tracking-[.15em] uppercase text-[.68rem] opacity-60 mb-2">Email</span>
            <span className="font-label text-[.85rem]">{author.email}</span>
          </a>
        </RevealOnScroll>
      </div>
    </Section>
  );
}