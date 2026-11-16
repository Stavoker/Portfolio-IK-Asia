import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { DevelopmentProcess } from "@/components/DevelopmentProcess";
import { Hero } from "@/components/Hero";
import { InfoStrip } from "@/components/InfoStrip";
import { Projects } from "@/components/Projects";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <InfoStrip />
      <Projects />
      <DevelopmentProcess />
      <Contact />
    </main>
  );
}
