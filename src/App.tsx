import { useEffect, useState } from 'react';
import Preloader from '@/components/Preloader';
import Chatbot from '@/components/Chatbot';
import CustomCursor from '@/components/CustomCursor';
import FloatingTechIcons from '@/components/FloatingTechIcons';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TechStackBanner from '@/components/TechStackBanner';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { profile } from '@/data/portfolio';

export default function App() {
  const [loading, setLoading] = useState(true);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  useEffect(() => {
    document.title = `${profile.name} — AI/ML & Engineering Portfolio`;
  }, []);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <div className="relative min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 selection:text-white overflow-x-hidden">
        <FloatingTechIcons />
        <CustomCursor />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <TechStackBanner />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Contact />
        </main>
        <Footer onBackToTop={scrollToTop} />
        <Chatbot />
      </div>
    </>
  );
}
