import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { Label } from "@/components/ui/Label";
import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { BackLink } from "@/components/layout/BackLink";
import { SectionWrap } from "@/components/layout/SectionWrap";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { ProjectCover } from "@/components/project/ProjectCover";
import {
  ProjectOverview,
  ProjectFeatureList,
} from "@/components/project/ProjectOverview";
import { ProjectGallery } from "@/components/project/ProjectGallery";
import { ProjectInfoGrid } from "@/components/project/ProjectInfoGrid";
import { ProjectTeam } from "@/components/project/ProjectTeam";
import { ProjectContributions } from "@/components/project/ProjectContributions";
import { ProjectEditorTools } from "@/components/project/ProjectEditorTools";
import { CodeSampleBlock } from "@/components/project/CodeSampleBlock";
import { ProjectChallenges } from "@/components/project/ProjectChallenges";
import { ProjectLinks } from "@/components/project/ProjectLinks";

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

  const hasFeatures = (project.features?.length ?? 0) > 0;
  const hasGallery =
    (project.screenshots?.length ?? 0) > 0 || (project.videos?.length ?? 0) > 0;
  const hasEditorTools = (project.editorTools?.length ?? 0) > 0;
  const hasCodeSamples = (project.codeSamples?.length ?? 0) > 0;
  const hasChallengesOrLessons =
    (project.challenges?.filter((c) => c.challenge.trim()).length ?? 0) > 0 ||
    (project.lessonsLearned?.filter((l) => l.trim()).length ?? 0) > 0;
  const hasLinks = !!project.links;

  return (
    <>
      <Navbar isHome={false} />

      <main id="top">
        {/* Header + Team + Cover (no top divider — mirrors the design's first wrap) */}
        <div className="max-w-[1040px] mx-auto px-[var(--gap)]">
          <BackLink href="/#work">← Back to Work</BackLink>
          <ProjectHeader project={project} />

          {project.contributors && project.contributors.length > 0 && (
            <div className="pb-10">
              <Label>Credits</Label>
              <h2 className="mt-1.5 mb-[0.9rem] text-[clamp(1.5rem,3.5vw,2rem)]">
                Team
              </h2>
              <ProjectTeam contributors={project.contributors} />
            </div>
          )}

          <ProjectCover cover={project.cover} title={project.title} />
        </div>

        {/* Overview */}
        <SectionWrap id="overview" label="Overview" title="What This Project Is">
          <ProjectOverview overview={project.overview} />
        </SectionWrap>

        {/* Key Features */}
        {hasFeatures && (
          <SectionWrap id="features" label="Highlights" title="Key Features">
            <ProjectFeatureList features={project.features!} />
          </SectionWrap>
        )}

        {/* Gallery */}
        {hasGallery && (
          <SectionWrap id="gallery" label="Gallery" title="Screenshots & Media">
            <ProjectGallery
              screenshots={project.screenshots}
              videos={project.videos}
            />
          </SectionWrap>
        )}

        {/* Technology */}
        <SectionWrap id="technology" label="Details" title="Technology">
          <ProjectInfoGrid project={project} />
        </SectionWrap>

        {/* My Contributions */}
        <SectionWrap id="role" label="My Role" title="Contributions">
          <ProjectContributions contributions={project.contributions} />
        </SectionWrap>

        {/* Editor Tools */}
        {hasEditorTools && (
          <SectionWrap id="editor-tools" label="Tooling" title="Editor Tools">
            <ProjectEditorTools tools={project.editorTools!} />
          </SectionWrap>
        )}

        {/* Code Samples */}
        {hasCodeSamples && (
          <SectionWrap id="code-samples" label="Portfolio" title="Code Samples">
            <div className="flex flex-col gap-6">
              {project.codeSamples!.map((sample) => (
                <CodeSampleBlock key={sample.title} sample={sample} />
              ))}
            </div>
          </SectionWrap>
        )}

        {/* Engineering Challenges & Lessons */}
        {hasChallengesOrLessons && (
          <SectionWrap id="challenges" label="Engineering" title="Challenges & Lessons">
            <ProjectChallenges
              challenges={project.challenges}
              lessonsLearned={project.lessonsLearned}
            />
          </SectionWrap>
        )}

        {/* Links */}
        {hasLinks && (
          <SectionWrap id="links" label="Resources" title="Links">
            <ProjectLinks links={project.links!} />
          </SectionWrap>
        )}

        {/* Disclaimer */}
        {project.disclaimer && (
          <SectionWrap>
            <div className="border border-ink p-4 flex items-start gap-3 font-mono text-[0.8rem] text-muted-ink">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0 mt-[0.15rem]"
              >
                <path d="M12 9v4" />
                <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                <path d="M12 17h.01" />
              </svg>
              <span>{project.disclaimer}</span>
            </div>
          </SectionWrap>
        )}
      </main>

      <Footer />
    </>
  );
}