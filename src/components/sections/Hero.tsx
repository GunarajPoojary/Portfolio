import { author } from "@/data/author";

export function Hero() {
  return (
    <header className="hero" id="top">
      <h1>{author.tagline}</h1>
      <p>{author.heroSubtitle}</p>
    </header>
  );
}