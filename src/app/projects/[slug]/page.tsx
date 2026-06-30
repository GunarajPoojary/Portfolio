import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";

import { ProjectHeader } from "@/components/project/sections/ProjectHeader";
import { ProjectCover } from "@/components/project/sections/ProjectCover";
import { ProjectOverview } from "@/components/project/sections/ProjectOverview";
import { ProjectTeam } from "@/components/project/sections/ProjectTeam";
import { ProjectFeatures } from "@/components/project/sections/ProjectFeatures";
import { ProjectMedia } from "@/components/project/sections/ProjectMedia";
import { ProjectContributions } from "@/components/project/sections/ProjectContributions";
import { ProjectTechnologies } from "@/components/project/sections/ProjectTechnologies";
import { ProjectEditorTools } from "@/components/project/sections/ProjectEditorTools";
import { ProjectCodeSamples } from "@/components/project/sections/ProjectCodeSamples";
import { ProjectChallenges } from "@/components/project/sections/ProjectChallenges";
import { ProjectLessonsLearned } from "@/components/project/sections/ProjectLessonsLearned";
import { ProjectLinks } from "@/components/project/sections/ProjectLinks";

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
        <ProjectHeader project={project} />
        <ProjectCover project={project} />
        <ProjectOverview project={project} />
        <ProjectTeam project={project} />
        <ProjectFeatures project={project} />
        <ProjectMedia project={project} />
        <ProjectContributions project={project} />
        <ProjectTechnologies project={project} />
        <ProjectEditorTools project={project} />
        <ProjectCodeSamples project={project} />
        <ProjectChallenges project={project} />
        <ProjectLessonsLearned project={project} />
        <ProjectLinks project={project} />
      </main>
      <Footer />
    </>
  );
}
