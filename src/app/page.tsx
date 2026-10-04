import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <div className="wrap">
        <Navbar />
        <main>
          <Hero />
          <FeaturedProjects />
          <Experience />
          <About />
          <Contact />
        </main>
      </div>
      <Footer />
    </>
  );
}
