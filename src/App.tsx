import { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import Lenis from 'lenis';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { ParticleBackground } from '@/components/ParticleBackground';
import { RobotController } from '@/components/Robot';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceSection } from '@/components/experience';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import './index.css';

function PortfolioApp() {
  // Initialise Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* 3D Particle Nebula backdrop */}
      <ParticleBackground />

      {/* Interactive Developer Robot Companion */}
      <RobotController />

      {/* Global motion layer */}
      <ScrollProgress />
      <CustomCursor />

      {/* Layout */}
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <PortfolioApp />
    </ThemeProvider>
  );
}
