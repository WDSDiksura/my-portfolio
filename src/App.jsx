import Testimonials from './components/Testimonials'; // ඔයාගේ file path එක අනුව
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CVModal from './components/CVModal';

// ===================================================================
// Main Application Component
// Assembles all modular components with dynamic theme & live CV support
// Simple, clean and readable React code
// ===================================================================

export default function App() {
  const [theme, setTheme] = useState('indigo');
  const [mode, setMode] = useState(() => localStorage.getItem('portfolio-mode') || 'dark');
  const [isCvOpen, setIsCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    localStorage.setItem('portfolio-mode', mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="portfolio-app" data-theme={theme} data-mode={mode}>
      {/* Interactive 60fps Canvas Particle Constellation */}
      <ParticleBackground mode={mode} />

      {/* Dynamic Ambient Background Glow Elements */}
      <div className="ambient-glow ambient-glow-1" />
      <div className="ambient-glow ambient-glow-2" />
      <div className="ambient-glow ambient-glow-3" />

      {/* Glassmorphic Navigation with Live CV Trigger */}
      <Navbar 
        currentTheme={theme} 
        onThemeChange={setTheme} 
        mode={mode}
        onToggleMode={toggleMode}
        onOpenCv={() => setIsCvOpen(true)}
      />

      {/* Main Portfolio Sections */}
      <main>
        <Hero onOpenCv={() => setIsCvOpen(true)} />
        <About onOpenCv={() => setIsCvOpen(true)} />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer with Circular Scroll Progress */}
      <Footer onOpenCv={() => setIsCvOpen(true)} />

      {/* Live Auto-Updating Professional CV Modal */}
      <CVModal 
        isOpen={isCvOpen} 
        onClose={() => setIsCvOpen(false)} 
      />
    </div>
  );
}
