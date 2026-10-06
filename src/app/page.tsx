import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/NavBar";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";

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
        </main>
      </div>
      <Footer />
    </>
  );
}
