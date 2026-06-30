import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { CodeSampleBlock } from "@/components/project/CodeSampleBlock";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="p-8 space-y-8">

        {/* Header */}
        <section className="border p-8 space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h1>{project.title}</h1>
              {project.subtitle && (
                <p className="text-muted-foreground">{project.subtitle}</p>
              )}
            </div>
            <span className="border px-3 py-1 text-sm">{project.status}</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="border px-2 py-0.5 text-xs">{project.projectType}</span>
            {project.genres?.map((genre) => (
              <span key={genre} className="border px-2 py-0.5 text-xs">{genre}</span>
            ))}
            {project.platforms.map((platform) => (
              <span key={platform.name} className="border px-2 py-0.5 text-xs">{platform.name}</span>
            ))}
          </div>

          {project.disclaimer && (
            <p className="text-xs text-muted-foreground border-t pt-2 mt-2">
              {project.disclaimer}
            </p>
          )}
        </section>

        {/* Cover */}
        {project.cover && (
          <section className="border p-8 space-y-2">
            <h2>Cover</h2>
            <img
              src={project.cover}
              alt={`${project.title} cover`}
              className="w-full object-cover"
            />
          </section>
        )}

        {/* Overview */}
        <section className="border p-8 space-y-4">
          <h2>Overview</h2>
          <p>{project.overview}</p>

          <div className="grid grid-cols-2 gap-4">
            <div className="border p-4 space-y-1">
              <p className="text-sm text-muted-foreground">Engine</p>
              <p>{project.engine}</p>
            </div>
            <div className="border p-4 space-y-1">
              <p className="text-sm text-muted-foreground">Languages</p>
              <p>{project.languages.join(", ")}</p>
            </div>
            <div className="border p-4 space-y-1">
              <p className="text-sm text-muted-foreground">Team Size</p>
              <p>{project.teamSize ?? "—"}</p>
            </div>
            <div className="border p-4 space-y-1">
              <p className="text-sm text-muted-foreground">Duration</p>
              <p>
                {project.duration
                  ? `${project.duration.start} — ${project.duration.end ?? "Present"}`
                  : "—"}
              </p>
            </div>
          </div>
        </section>

        {/* Team */}
        {project.contributors && project.contributors.length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Team</h2>
            <div className="grid grid-cols-2 gap-4">
              {project.contributors.map((c, i) => (
                <div key={i} className="border p-4 space-y-1">
                  <p className="font-semibold">{c.name.trim()}</p>
                  <p className="text-sm text-muted-foreground">{c.role.trim()}</p>
                  {c.website && (
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs hover:underline block pt-1"
                    >
                      {c.website.replace("https://", "")}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Features</h2>
            <ul className="space-y-2">
              {project.features.map((feature, i) => (
                <li key={i} className="border p-3 text-sm">{feature}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Screenshots */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Screenshots</h2>
            <div className="grid grid-cols-2 gap-4">
              {project.screenshots.map((s, i) => (
                <div key={i} className="border space-y-1">
                  <img
                    src={s.image}
                    alt={s.caption ?? `Screenshot ${i + 1}`}
                    className="w-full object-cover"
                  />
                  {s.caption && (
                    <p className="text-xs text-muted-foreground p-2">{s.caption}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Videos */}
        {project.videos && project.videos.length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Videos</h2>
            <div className="grid grid-cols-2 gap-4">
              {project.videos.map((v, i) => (
                <div key={i} className="border">
                  {v.type === "youtube" ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${v.url}`}
                      title={v.title ?? `Video ${i + 1}`}
                      className="w-full aspect-video"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={v.url}
                      controls
                      className="w-full"
                    />
                  )}
                  {(v.title || v.caption) && (
                    <p className="text-xs text-muted-foreground p-2">
                      {v.title ?? v.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* My Contributions */}
        <section className="border p-8 space-y-4">
          <h2>My Contributions</h2>
          <div className="space-y-4">
            {project.contributions.map((contribution) => (
              <div key={contribution.category} className="border p-4 space-y-2">
                <p className="font-semibold">{contribution.category}</p>
                <ul className="space-y-1">
                  {contribution.items.map((item, i) => (
                    <li key={i} className="text-sm">— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies */}
        <section className="border p-8 space-y-4">
          <h2>Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <div key={tech.name} className="border px-3 py-2 space-y-0.5">
                <p className="text-sm">{tech.name}</p>
                <p className="text-xs text-muted-foreground">{tech.category}</p>
              </div>
            ))}
          </div>

          {project.architecture && (
            <div className="grid grid-cols-2 gap-4 pt-2">
              {project.architecture.principles && project.architecture.principles.length > 0 && (
                <div className="border p-4 space-y-2">
                  <p className="text-sm text-muted-foreground">Principles</p>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.principles.map((p) => (
                      <span key={p} className="border px-2 py-0.5 text-xs">{p}</span>
                    ))}
                  </div>
                </div>
              )}
              {project.architecture.patterns && project.architecture.patterns.length > 0 && (
                <div className="border p-4 space-y-2">
                  <p className="text-sm text-muted-foreground">Patterns</p>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.patterns.map((p) => (
                      <span key={p} className="border px-2 py-0.5 text-xs">{p}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Editor Tools */}
        {project.editorTools && project.editorTools.length > 0 && (
          <section className="border p-8 space-y-6">
            <h2>Editor Tools</h2>
            {project.editorTools.map((tool) => (
              <div key={tool.title} className="border p-6 space-y-4">
                <h3>{tool.title}</h3>

                {tool.description && <p className="text-sm">{tool.description}</p>}

                {tool.howToUse && (
                  <div className="border p-4 space-y-1">
                    <p className="text-sm text-muted-foreground">How to Use</p>
                    <p className="text-sm whitespace-pre-line">{tool.howToUse.trim()}</p>
                  </div>
                )}

                {tool.screenshots && tool.screenshots.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Screenshots</p>
                    <div className="grid grid-cols-2 gap-4">
                      {tool.screenshots.map((s, i) => (
                        <div key={i} className="border space-y-1">
                          <img
                            src={s.image}
                            alt={s.caption ?? `Screenshot ${i + 1}`}
                            className="w-full object-cover"
                          />
                          {s.caption && (
                            <p className="text-xs text-muted-foreground p-2">{s.caption}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {tool.videos && tool.videos.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Videos</p>
                    <div className="grid grid-cols-2 gap-4">
                      {tool.videos.map((v, i) => (
                        <div key={i} className="border">
                          {v.type === "youtube" ? (
                            <iframe
                              src={`https://www.youtube.com/embed/${v.url}`}
                              title={v.title ?? `Video ${i + 1}`}
                              className="w-full aspect-video"
                              allowFullScreen
                            />
                          ) : (
                            <video
                              src={v.url}
                              controls
                              className="w-full"
                            />
                          )}
                          {(v.title || v.caption) && (
                            <p className="text-xs text-muted-foreground p-2">
                              {v.title ?? v.caption}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Code Samples */}
        {project.codeSamples && project.codeSamples.length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Code Samples</h2>
            {project.codeSamples.map((sample) => (
              <CodeSampleBlock key={sample.title} sample={sample} />
            ))}
          </section>
        )}

        {/* Engineering Challenges */}
        {project.challenges && project.challenges.filter((c) => c.challenge.trim()).length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Engineering Challenges</h2>
            <div className="space-y-4">
              {project.challenges
                .filter((c) => c.challenge.trim())
                .map((c, i) => (
                  <div key={i} className="border p-4 space-y-3">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Challenge</p>
                      <p className="text-sm">{c.challenge}</p>
                    </div>
                    {c.action && (
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Action</p>
                        <p className="text-sm">{c.action}</p>
                      </div>
                    )}
                    {c.result && (
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Result</p>
                        <p className="text-sm">{c.result}</p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Lessons Learned */}
        {project.lessonsLearned && project.lessonsLearned.filter((l) => l.trim()).length > 0 && (
          <section className="border p-8 space-y-4">
            <h2>Lessons Learned</h2>
            <ul className="space-y-2">
              {project.lessonsLearned
                .filter((l) => l.trim())
                .map((lesson, i) => (
                  <li key={i} className="border p-3 text-sm">— {lesson}</li>
                ))}
            </ul>
          </section>
        )}

        {/* Links */}
        {project.links && (
          <section className="border p-8 space-y-4">
            <h2>Links</h2>
            <div className="flex flex-wrap gap-3">
              {project.links.repository?.github && (
                <a href={project.links.repository.github} target="_blank" rel="noopener noreferrer">
                  <button className="border px-4 py-2 text-sm">GitHub</button>
                </a>
              )}
              {project.links.playable?.itch && (
                <a href={project.links.playable.itch} target="_blank" rel="noopener noreferrer">
                  <button className="border px-4 py-2 text-sm">itch.io</button>
                </a>
              )}
              {project.links.playable?.steam && (
                <a href={project.links.playable.steam} target="_blank" rel="noopener noreferrer">
                  <button className="border px-4 py-2 text-sm">Steam</button>
                </a>
              )}
              {project.links.playable?.googlePlay && (
                <a href={project.links.playable.googlePlay} target="_blank" rel="noopener noreferrer">
                  <button className="border px-4 py-2 text-sm">Google Play</button>
                </a>
              )}
              {project.links.playable?.website && (
                <a href={project.links.playable.website} target="_blank" rel="noopener noreferrer">
                  <button className="border px-4 py-2 text-sm">Website</button>
                </a>
              )}
            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  );
}