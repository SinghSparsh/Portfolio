import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Meteors from "@/components/Meteors";
import CustomCursor from "@/components/CustomCursor";
import FloatingDock from "@/components/FloatingDock";
import GrainOverlay from "@/components/GrainOverlay";
import ScrollProgress from "@/components/ScrollProgress";
import ResumeButton from "@/components/ResumeButton";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <GrainOverlay />
      <ScrollProgress />
      <Meteors />
      <FloatingDock />
      <ResumeButton />
      <main>
        <Hero />
        <Stats />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
