import { SectionWrap } from "@/components/layout/SectionWrap";
import { Pill } from "@/components/ui/Pill";
import { author } from "@/data/author";

export function Contact() {
  return (
    <SectionWrap id="contact" label="Contact" title="Let's Build Something" headAlign="center">
      <div className="max-w-[560px] mx-auto text-center">

        <span className="inline-block font-mono tracking-[0.03em] border-2 border-ink text-[0.82rem] px-[1.4rem] py-3 bg-ink text-paper">
          {author.email}
        </span>

        <div className="flex gap-3 justify-center flex-wrap mt-6">
          {author.socials.map((social) => (
            <Pill
              key={social.label}
              href={social.href}
              external
              aria-label={social.label}
              className="px-4 py-2 text-sm tracking-normal"
            >
              {social.label}
            </Pill>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}