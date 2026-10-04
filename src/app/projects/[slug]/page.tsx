import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { author } from "@/data/author";
import { getProjectBySlug, getProjects } from "@/lib/projects";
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} – ${author.name}`,
    description: project.subtitle ?? project.overview,
  };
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
      <div className="wrap">
        <Navbar isHome={false} />

        <main className="pv" id="top">
          <BackLink href="/#projects">Back to projects</BackLink>

          <ProjectHeader project={project} />

          {project.contributors && project.contributors.length > 0 && (
            <>
              <h4>Team</h4>
              <ProjectTeam contributors={project.contributors} />
            </>
          )}

          <ProjectCover cover={project.cover} title={project.title} />

          <SectionWrap id="overview" title="What this project is">
            <ProjectOverview overview={project.overview} />
          </SectionWrap>

          {hasFeatures && (
            <SectionWrap id="features" title="Key features">
              <ProjectFeatureList features={project.features!} />
            </SectionWrap>
          )}

          {hasGallery && (
            <SectionWrap id="gallery" title="Screenshots and media">
              <ProjectGallery
                screenshots={project.screenshots}
                videos={project.videos}
              />
            </SectionWrap>
          )}

          <SectionWrap id="technology" title="Technology">
            <ProjectInfoGrid project={project} />
          </SectionWrap>

          <SectionWrap id="role" title="Contributions">
            <ProjectContributions contributions={project.contributions} />
          </SectionWrap>

          {hasEditorTools && (
            <SectionWrap id="editor-tools" title="Editor tools">
              <ProjectEditorTools tools={project.editorTools!} />
            </SectionWrap>
          )}

          {hasCodeSamples && (
            <SectionWrap id="code-samples" title="Code samples">
              <div className="stack">
                {project.codeSamples!.map((sample) => (
                  <CodeSampleBlock key={sample.title} sample={sample} />
                ))}
              </div>
            </SectionWrap>
          )}

          {hasChallengesOrLessons && (
            <SectionWrap id="challenges" title="Challenges and lessons">
              <ProjectChallenges
                challenges={project.challenges}
                lessonsLearned={project.lessonsLearned}
              />
            </SectionWrap>
          )}

          {hasLinks && (
            <SectionWrap id="links" title="Links">
              <ProjectLinks links={project.links!} />
            </SectionWrap>
          )}

          {project.disclaimer && (
            <SectionWrap>
              <div className="note sk hach">{project.disclaimer}</div>
            </SectionWrap>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}
