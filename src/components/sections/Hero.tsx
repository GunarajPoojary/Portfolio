import { author } from "@/data/author";
import { Label } from "@/components/ui/Label";

export function Hero() {
  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center items-center text-center max-w-[760px] mx-auto px-[var(--gap)] py-[clamp(3.5rem,9vw,6.5rem)]"
    >
      <Label className="mb-[1.1rem]">{author.title}</Label>
      <h1 className="text-[clamp(2.2rem,5.5vw,3.6rem)] leading-[1.15]">
        {author.tagline}
      </h1>
      <p className="max-w-[480px] mx-auto mt-5 text-muted-ink text-base">
        {author.heroSubtitle}
      </p>
      <div className="flex gap-[0.9rem] justify-center flex-wrap mt-8">
        <a
          href="#work"
          className="font-mono text-[0.82rem] tracking-[0.03em] px-[1.4rem] py-3 border-2 border-ink bg-ink text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="font-mono text-[0.82rem] tracking-[0.03em] px-[1.4rem] py-3 border-2 border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
