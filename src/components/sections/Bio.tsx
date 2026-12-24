import { asset } from "@/lib/asset";
import Image from "next/image";
import { author } from "@/data/author";
import { skills } from "@/data/skills";

export function Bio() {
  const skillNames = skills.flatMap((g) => g.skills.map((s) => s.name));

  return (
    <section id="bio">
      <h2>Bio</h2>
      <p className="sub">A little about the person behind the games.</p>

      <div className="bio">
        <figure className="photo">
          <div className="frame">
            <i className="tape l" />
            <i className="tape r" />
            <div className="pic">
              <Image src={asset(author.avatar)} alt={`Portrait of ${author.name}`} width={340} height={340} />
            </div>
            <figcaption>{author.name}</figcaption>
          </div>
        </figure>

        <article className="bio-card">
          <h3>{author.title}</h3>
          <p>{author.bio}</p>

          {author.facts && author.facts.length > 0 && (
            <ul className="facts">
              {author.facts.map((f) => (
                <li key={f.label}>
                  <span>{f.label}</span>
                  <b>{f.value}</b>
                </li>
              ))}
            </ul>
          )}

          <ul className="chips" aria-label="Skills">
            {skillNames.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
