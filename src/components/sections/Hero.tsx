import { author } from "@/data/author";

export function Hero() {
  // The last word of the tagline gets the hand-drawn wavy underline.
  const words = author.tagline.split(" ");
  const last = words.pop();

  return (
    <header className="hero" id="top">
      <h1>
        {words.join(" ")} <span className="u">{last}</span>
      </h1>
      <p>{author.heroSubtitle}</p>
    </header>
  );
}