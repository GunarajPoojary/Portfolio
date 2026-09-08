import { author } from "@/data/author";
import { Label } from "@/components/ui/Label";
import { Pill } from "@/components/ui/Pill";

export function Hero() {
  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center items-center text-center max-w-[760px] mx-auto px-[var(--gap)] py-[clamp(3.5rem,9vw,6.5rem)]"
    >
      <Label className="mb-[1.1rem]">{author.title}</Label>
      <h1 className="text-[clamp(2.2rem,5.5vw,3.6rem)] leading-[1.15]">{author.tagline}</h1>
      <p className="max-w-[480px] mx-auto mt-5 text-muted-ink text-base">{author.heroSubtitle}</p>
      <div className="flex gap-[0.9rem] justify-center flex-wrap mt-8">
        <Pill href="#work" variant="filled">View Work</Pill>
        <Pill href="#contact" variant="outline">Say Hello</Pill>
      </div>
    </section>
  );
}
