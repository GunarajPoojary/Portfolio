import { author } from "@/data/author";
import { SectionWrap } from "@/components/layout/SectionWrap";

export function Contact() {
  return (
    <SectionWrap
      id="contact"
      label="Contact"
      title="Let's Build Something"
      headAlign="center"
    >
      <div className="max-w-[560px] mx-auto p-9 text-center border-2 border-ink">
        <h3 className="text-[1.3rem]">
          Got a project, role, or idea to talk about?
        </h3>

        <p className="text-muted-ink mt-[0.6rem] mb-6 text-[0.9rem]">
          I read every message — usually within a couple of days.
        </p>

        <a
          href={`mailto:${author.email}`}
          className="inline-block font-mono text-[0.82rem] tracking-[0.03em] px-[1.4rem] py-3 border-2 border-ink bg-ink text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          {author.email}
        </a>

        <div className="flex gap-3 justify-center flex-wrap mt-6">
          {author.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="px-4 py-2 border-2 border-ink font-mono text-sm transition-colors hover:bg-ink hover:text-paper"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}
