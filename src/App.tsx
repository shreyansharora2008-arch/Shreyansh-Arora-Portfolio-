import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { SupportingProjectsSection } from './components/SupportingProjectsSection';
import { WhyWorkWithMeSection } from './components/WhyWorkWithMeSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ToolsAndCertificationsSection } from './components/ToolsAndCertificationsSection';
import { CollaborationSection } from './components/CollaborationSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { AnyProject, CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';

export function App() {
  const [ready, setReady] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<AnyProject | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll (respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (selectedProject || contactOpen) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
  }, [selectedProject, contactOpen]);

  // Active navigation observer
  useEffect(() => {
    const sectionIds = ['hero', 'work', 'about', 'skills', 'contact'];
    const onScroll = () => {
      const marker = window.innerHeight * 0.38;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white">
      <Preloader onComplete={() => setReady(true)} />

      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        {/* SECTION 01 — IMMERSIVE HERO */}
        <HeroSection
          ready={ready}
          onExploreWork={() => scrollToSection('work')}
          onOpenContact={() => setContactOpen(true)}
        />

        {/* SECTION 02 — SELECTED WORK / FEATURED PROJECTS */}
        <SelectedWorkSection
          onSelectProject={(project) =>
            setSelectedProject({ kind: 'flagship', data: project })
          }
        />

        {/* SUPPORTING PROJECT COLLECTION — MORE EXPERIMENTS & EXPLORATIONS */}
        <SupportingProjectsSection
          onSelectProject={(project) =>
            setSelectedProject({ kind: 'supporting', data: project })
          }
        />

        {/* SECTION 03 — WHY WORK WITH ME? */}
        <WhyWorkWithMeSection />

        {/* SECTION 04 — ABOUT ME */}
        <AboutSection />

        {/* SECTION 05 — SKILLS & EXPERTISE */}
        <SkillsSection />

        {/* SECTION 06 — TOOLS & TECHNOLOGY + SECTION 07 — CERTIFICATIONS */}
        <ToolsAndCertificationsSection />

        {/* SECTION 08 — COLLABORATION / SOCIAL PROOF */}
        <CollaborationSection />

        {/* SECTION 09 — FAQ */}
        <FaqSection />
      </main>

      {/* SECTION 10 — CONTACT / FINAL CTA & FOOTER */}
      <ContactFooterSection
        onOpenContact={() => setContactOpen(true)}
        onExploreWork={() => scrollToSection('work')}
      />

      {/* CASE STUDY DETAIL EXPERIENCE */}
      <CaseStudyModal
        selected={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelect={(project) => setSelectedProject(project)}
      />

      {/* GET IN TOUCH MODAL */}
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
