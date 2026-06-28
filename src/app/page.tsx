import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";

import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="space-y-8 p-8">
        <Hero />
        <FeaturedProjects />
        <About />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}