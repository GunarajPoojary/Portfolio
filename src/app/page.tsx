import { Footer } from "@/components/layout/Footer";
import { NavBar, type NavItem } from "@/components/layout/NavBar";
import { Bio } from "@/components/sections/Bio";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { author } from "@/data/author";
import { experience } from "@/data/experience";
import { getOtherItems, getSelectedItems } from "@/lib/projects";

const Divider = () => <div className="dv" role="separator" aria-hidden="true" />;

export default function HomePage() {
  const links: NavItem[] = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    ...(experience.length > 0 ? [{ id: "experience", label: "Experience" }] : []),
    { id: "bio", label: "Bio" },
  ];

  return (
    <>
      <NavBar links={links} resumeUrl={author.resumeUrl} />
      <main>
        <Hero />
        <a className="scroll" href="#projects" aria-label="Scroll to projects">
          scroll down<span>↓</span>
        </a>
        <Divider />
        <Projects selected={getSelectedItems()} others={getOtherItems()} />
        {experience.length > 0 && (
          <>
            <Divider />
            <Experience />
          </>
        )}
        <Divider />
        <Bio />
      </main>
      <Footer />
    </>
  );
}
