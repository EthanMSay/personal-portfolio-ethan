import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Reveal from "@/components/ui/Reveal";

export default function Home() {
  return (
    <main>
      <Hero />

      <Reveal>
        <FeaturedProjects />
      </Reveal>

      <Reveal>
        <About />
      </Reveal>

      <Reveal>
        <Experience />
      </Reveal>

      <Reveal>
        <Skills />
      </Reveal>

      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
}