"use client";

import { SectionWrap } from "@/components/layout/SectionWrap";
import { ArchiveList } from "@/components/project/ArchiveList";
import { ProfessionalCard } from "@/components/project/ProfessionalCard";
import { ProjectCard } from "@/components/project/ProjectCard";
import {
  getFeaturedProjects,
  getListItems,
  getProjectsByCategory,
} from "@/lib/projects";
import { useEffect, useMemo, useRef, useState } from "react";

export function FeaturedProjects() {
  const featured = useMemo(() => getFeaturedProjects(), []);
  const professional = useMemo(() => getProjectsByCategory("Professional"), []);
  const jams = useMemo(() => getListItems("Game jam"), []);
  const learning = useMemo(() => getListItems("Learning"), []);
  const total = professional.length + jams.length + learning.length;

  const [expanded, setExpanded] = useState(false);
  const rest = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (expanded) {
      rest.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [expanded]);

  return (
    <>
      <SectionWrap id="projects" title="Proud of" icon="ctrl">
        <p className="sechint mono">My {featured.length} picks.</p>
        <div className="grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </SectionWrap>

      <div className="allwrap after">
        <button
          type="button"
          className="more sk ink"
          aria-expanded={expanded}
          aria-controls="all-projects"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Hide all projects" : `Browse all ${total} projects`}
        </button>
      </div>

      {expanded && (
        <div id="all-projects" ref={rest}>
          <SectionWrap title="Professional" icon="bag">
            <p className="sechint mono">
              {professional.length} internship projects
            </p>
            <div className="pro">
              {professional.map((project) => (
                <ProfessionalCard key={project.slug} project={project} />
              ))}
            </div>
          </SectionWrap>

          <SectionWrap title="Game jams" icon="ctrl">
            <p className="sechint mono">
              {jams.length} finished games made against a deadline
            </p>
            <ArchiveList items={jams} />
          </SectionWrap>

          <SectionWrap title="Learning projects" icon="face">
            <p className="sechint mono">
              {learning.length} solo builds, one idea at a time. Where the
              source is gone, a browser build still plays.
            </p>
            <ArchiveList items={learning} byYear />
          </SectionWrap>
        </div>
      )}
    </>
  );
}
