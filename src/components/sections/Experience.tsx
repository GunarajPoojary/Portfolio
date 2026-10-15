import { experience } from "@/data/experience";

export function Experience() {
  if (experience.length === 0) return null;

  return (
    <section id="experience">
      <h2>Experience</h2>
      <p className="sub">The quests I&apos;ve completed so far.</p>

      <div className="path">
        {experience.map((job, i) => (
          <div className="stop" key={`${job.company}-${job.role}-${i}`}>
            {/* newest job gets the highest number */}
            <div className="dot" aria-hidden="true">
              {experience.length - i}
            </div>
            <article className="card">
              <span className="when">{job.period}</span>
              <h3>{job.role}</h3>
              <p className="org">{job.company}</p>
              <ul>
                {job.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
              {job.tags.length > 0 && (
                <ul className="chips" aria-label="Tech used">
                  {job.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
