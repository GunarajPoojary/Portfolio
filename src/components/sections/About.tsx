import Image from "next/image";
import { author } from "@/data/author";
import { Section } from "@/components/ui/Section";
import { TagLabel } from "@/components/ui/TagLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function About() {
  return (
<<<<<<< Updated upstream
    <Section id="about" data-index="02" dark pattern="dark" cornerSlice="accent" className="py-28">
      <div className="max-w-[var(--container)] mx-auto px-7">
=======
    <Section id="about" index="02" className="py-24">
      <RevealOnScroll><TagLabel word="About" num="02" /></RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-14 items-start">
>>>>>>> Stashed changes
        <RevealOnScroll>
          <div className="relative bracket w-[220px] h-[220px] border border-[var(--line-strong)]">
            <span className="bracket-tr" /><span className="bracket-bl" />
            {author.avatar && <Image src={author.avatar} alt={author.name} fill className="object-cover" />}
          </div>
        </RevealOnScroll>

<<<<<<< Updated upstream
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <RevealOnScroll>
            <p className="text-[var(--muted-light)] leading-[1.75] text-[1rem] mb-5">
              {author.bio}
            </p>

            <div className="grid grid-cols-2 gap-6 mt-9">
              {[
                { num: author.socials.length + "+", label: "Active Platforms" },
                { num: "Unity", label: "Primary Engine" },
                { num: "C#", label: "Primary Language" },
                { num: "Open", label: "To Opportunities" },
              ].map(({ num, label }) => (
                <div key={label} className="border-t border-[var(--line-dark)] pt-3.5">
                  <p className="font-display text-[2.6rem] text-[var(--accent)] leading-none">
                    {num}
                  </p>
                  <p className="font-label tracking-[.06em] uppercase text-[.74rem] text-[var(--muted-light)] mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Avatar */}
          <RevealOnScroll>
            <div
              className="relative overflow-hidden rounded-[6px] bg-[linear-gradient(150deg,#1e1e16,#0b0b0c_65%)] flex items-center justify-center"
              style={{
                aspectRatio: "4/5",
                clipPath: "polygon(0 0,100% 0,100% 92%,88% 100%,0 100%)",
              }}
            >
              {author.avatar ? (
                <Image
                  src={author.avatar}
                  alt={author.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <span
                  className="font-display text-[8rem]"
                  style={{ color: "rgba(243,243,234,.08)" }}
                  aria-hidden="true"
                >
                  GP
                </span>
              )}
            </div>
          </RevealOnScroll>
        </div>
=======
        <RevealOnScroll>
          <h3 className="section-title !text-[1.4rem] !mb-4">{author.title}</h3>
          <p className="text-[var(--muted-light)] leading-relaxed max-w-[600px]">{author.bio}</p>
        </RevealOnScroll>
>>>>>>> Stashed changes
      </div>
    </Section>
  );
}