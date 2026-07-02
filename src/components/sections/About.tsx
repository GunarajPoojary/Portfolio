import Image from "next/image";
import { author } from "@/data/author";
import { Section } from "@/components/ui/Section";
import { TagLabel } from "@/components/ui/TagLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function About() {
  return (
    <Section
      id="about"
      data-index="02"
      dark
      pattern="dark"
      cornerSlice="accent"
      className="py-28"
    >
      <div className="max-w-[var(--container)] mx-auto px-7">
        <RevealOnScroll>
          <TagLabel word="About" num="02" />
        </RevealOnScroll>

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
                <div
                  key={label}
                  className="border-t-2 border-[var(--accent)] pt-3.5"
                >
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
              className="relative overflow-hidden bg-[linear-gradient(150deg,#1c2412,#0d0e12_65%)] flex items-center justify-center"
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
                  className="font-display text-[8rem] text-outline-accent"
                  aria-hidden="true"
                >
                  GP
                </span>
              )}
              {/* Hazard tape corner */}
              <div
                className="hazard-strip hazard-strip--thin absolute bottom-0 left-0 right-0"
                aria-hidden="true"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </Section>
  );
}
