import { CursorGlow, ScrollProgress } from "@/components/effects";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Projects } from "@/components/sections/projects";
import { Services, Skills } from "@/components/sections/services-skills";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <CursorGlow />
      <Nav />
      <Hero />
      <Marquee />
      <Projects />
      <Services />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
