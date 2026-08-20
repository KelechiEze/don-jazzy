import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Project, ColorTheme } from './types';
import { PROJECTS } from './data/portfolioData';
import GeometricBackground from './components/GeometricBackground';
import FloatingHUD from './components/FloatingHUD';
import HeroSection from './components/HeroSection';
import SelectedWorksFeed from './components/SelectedWorksFeed';
import StickyServicesSection from './components/StickyServicesSection';
import ClientsTestimonialsSection from './components/ClientsTestimonialsSection';
import ManifestoMarquee from './components/ManifestoMarquee';
import LeadershipSection from './components/LeadershipSection';
import FixedVideoSection from './components/FixedVideoSection';
import FooterSection from './components/FooterSection';
import ProjectModal from './components/ProjectModal';
import MenuDrawer from './components/MenuDrawer';
import { ambientAudio } from './utils/audio';

export default function App() {
  const [theme, setTheme] = useState<ColorTheme>('vibrant');
  const [activeSection, setActiveSection] = useState<'hero' | 'works' | 'services' | 'clients' | 'manifesto' | 'leadership' | 'cta'>('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis for that signature Framer buttery-smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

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

  // Section Observer to update corner HUD texts dynamically
  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero-section');
      const worksEl = document.getElementById('selected-works-section');
      const servicesEl = document.getElementById('services-section');
      const clientsEl = document.getElementById('clients-section');
      const manifestoEl = document.getElementById('manifesto-section');
      const leadershipEl = document.getElementById('leadership-section');
      const ctaEl = document.getElementById('cta-video-section');

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      if (ctaEl && scrollY >= ctaEl.offsetTop - windowHeight * 0.4) {
        setActiveSection('cta');
      } else if (leadershipEl && scrollY >= leadershipEl.offsetTop - windowHeight * 0.4) {
        setActiveSection('leadership');
      } else if (manifestoEl && scrollY >= manifestoEl.offsetTop - windowHeight * 0.4) {
        setActiveSection('manifesto');
      } else if (clientsEl && scrollY >= clientsEl.offsetTop - windowHeight * 0.4) {
        setActiveSection('clients');
      } else if (servicesEl && scrollY >= servicesEl.offsetTop - windowHeight * 0.4) {
        setActiveSection('services');
      } else if (worksEl && scrollY >= worksEl.offsetTop - windowHeight * 0.4) {
        setActiveSection('works');
      } else {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    const themes: ColorTheme[] = ['vibrant', 'electric', 'sunset', 'noir'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const handleToggleAudio = () => {
    const running = ambientAudio.toggle();
    setIsAudioOn(running);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(element, { offset: 0, duration: 1.5 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#e8e7e3] text-[#111111] selection:bg-black selection:text-white">
      {/* Dynamic Geometric Line Art SVG Background (Framing the experience) */}
      <GeometricBackground theme={theme} />

      {/* Floating HUD: S2 Top Center Pill, Corner Text Elements, Dynamic Controls */}
      <FloatingHUD
        activeSection={activeSection}
        onOpenMenu={() => setIsMenuOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isAudioOn={isAudioOn}
        onToggleAudio={handleToggleAudio}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 w-full flex flex-col">
        {/* Hero Section (00:00 - 00:09) */}
        <HeroSection
          theme={theme}
          onExplore={() => scrollToSection('selected-works-section')}
        />

        {/* Selected Works Feed (00:10 - 00:26) */}
        <SelectedWorksFeed
          projects={PROJECTS}
          theme={theme}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 
          Sticky / Fixed Stacking Full-Width Cards Section
          Full-width left to right, sticky top-0, white container center banner
        */}
        <StickyServicesSection theme={theme} />

        {/* 
          "TRUSTED BY THOUSANDS" Clients & Testimonials Section
          Dark background, dynamic interactive portrait & quote switcher with thumbnail selector
        */}
        <ClientsTestimonialsSection theme={theme} />

        {/* Manifesto Infinite Marquee */}
        <ManifestoMarquee />

        {/* 
          Leadership & "LET'S MAKE SOMETHING WORTH KEEPING." Section (Video 00:00 - 00:02)
          Sofia Varen portrait, couture silhouette, and booking action
        */}
        <LeadershipSection
          theme={theme}
          onBookCall={() => setIsMenuOpen(true)}
        />

        {/* 
          Fixed Video / Atmospheric CTA Section (Video 00:02 - 00:09)
          Fixed in place before footer; subsequent footer scrolls up over it
        */}
        <FixedVideoSection
          theme={theme}
          onReachOut={() => setIsMenuOpen(true)}
        />

        {/* 
          Monolithic AGENTURA Footer Section (Video 00:09 - 00:13)
          Giant AGENTURA headline, full navigation map, social links, and copyright
        */}
        <FooterSection
          onNavClick={(id) => scrollToSection(id)}
          onOpenProjectSingle={() => {
            if (PROJECTS.length > 0) setSelectedProject(PROJECTS[0]);
          }}
          onOpenContact={() => setIsMenuOpen(true)}
        />
      </main>

      {/* Project Detail Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
        allProjects={PROJECTS}
        theme={theme}
      />

      {/* Fullscreen S2 Menu Drawer */}
      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={scrollToSection}
        theme={theme}
      />
    </div>
  );
}

