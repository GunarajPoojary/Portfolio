import { author } from "@/data/author";

export function Hero() {
  // The last word of the name gets the highlight colour.
  const words = author.name.split(" ");
  const last = words.pop();

  return (
    <section className="hero" id="home">
      <p className="hello">Hi, I&apos;m</p>
      <h1>
        {words.length > 0 && `${words.join(" ")} `}
        <em>{last}</em>
      </h1>
      <p className="role">{author.tagline}</p>
      <p className="lead">{author.heroSubtitle}</p>
      <a className="xb" href="#projects">
        View my projects
      </a>
    </section>
  );
}
