import LoadingScreen from "@/components/layout/LoadingScreen";
import GridBackground from "@/components/effects/GridBackground";
import MouseGlow from "@/components/effects/MouseGlow";


import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import CommandDashboard from "@/components/ai/CommandDashboard";
import AICore from "@/components/core/AICore";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Vision from "@/components/vision/Vision";
import FutureLab from "@/components/futurelab/FutureLab";
import About from "@/components/about/About";
import Services from "@/components/services/Services";
import Contact from "@/components/contact/Contact";
import AIOrb from "@/components/ai/AIOrb";
import AIBrain from "@/components/brain/AIBrain";
import TechCloud from "@/components/tech/TechCloud";
import Footer from "@/components/layout/Footer";
import EnergyLink from "@/components/effects/EnergyLink";
import ParticleField from "@/components/effects/ParticleField";
import MemoryArchive from "@/components/archive/MemoryArchive";
import IndustryMatrix from "@/components/matrix/IndustryMatrix";
import AICursor from "@/components/effects/AICursor";
import ScrollScanner from "@/components/effects/ScrollScanner";


export default function Home() {
  return (
    <main>
      <LoadingScreen />

      <GridBackground />
      <MouseGlow />
      <ParticleField />
      <EnergyLink/>

      <AICursor />
      <ScrollScanner />

      <Navbar />
      <Hero />
      <CommandDashboard />
      <TechCloud />
      <AICore />
      <AIBrain />
      <About />
      <Services />
      <MemoryArchive />
      <Skills />
      <IndustryMatrix />
      <FutureLab />
      <Projects />
      <Vision />
      <Contact />
      <Footer />
      <AIOrb />
    </main>
  );
}