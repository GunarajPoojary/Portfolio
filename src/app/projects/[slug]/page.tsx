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
import { ProjectTOC } from "@/components/project/ProjectTOC";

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

  const tocItems = [
    { id: "overview", label: "Overview" },
    ...(hasFeatures ? [{ id: "features", label: "Highlights" }] : []),
    ...(hasGallery ? [{ id: "gallery", label: "Gallery" }] : []),
    { id: "technology", label: "Technology" },
    { id: "role", label: "My Role" },
    ...(hasEditorTools ? [{ id: "editor-tools", label: "Tooling" }] : []),
    ...(hasCodeSamples ? [{ id: "code-samples", label: "Portfolio" }] : []),
    ...(hasChallengesOrLessons ? [{ id: "challenges", label: "Engineering" }] : []),
    ...(hasLinks ? [{ id: "links", label: "Resources" }] : []),
  ];

  return (
    <>
      <Navbar isHome={false} />
      <ProjectTOC items={tocItems} />

      <main>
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
            <div className="border border-ink p-4 font-mono text-[0.8rem] text-muted-ink">
              {project.disclaimer}
            </div>
          </SectionWrap>
        )}
      </main>

      <Footer isHome={false} />
    </>
  );
}