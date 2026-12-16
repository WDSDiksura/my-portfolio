import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// ===================================================================
// Navbar: Blur Glassmorphism Navigation with Active Link Tracking
// Mobile Drawer, Night/Light Mode Toggle & Color Theme Aura Selector
// ===================================================================

export default function Navbar({ currentTheme, onThemeChange, mode = 'dark', onToggleMode, onOpenCv }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Track scroll position for navbar glass styling & active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const themes = [
    { id: 'indigo', name: 'Cyber Indigo', color: '#6366f1' },
    { id: 'emerald', name: 'Neon Emerald', color: '#10b981' },
    { id: 'rose', name: 'Sunset Rose', color: '#f43f5e' },
    { id: 'cyan', name: 'Electric Cyan', color: '#06b6d4' }
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        {/* Brand Logo */}
        <a href="#hero" className="nav-logo">
          <span>{personalInfo.name.split(' ')[0]}</span>
          <span className="gradient-text">{personalInfo.name.split(' ')[1] || ''}</span>
          <span className="nav-logo-dot"></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
              {activeSection === item.id && <span className="nav-active-pill" />}
            </a>
          ))}
        </nav>

        {/* Right Actions: Theme Aura Selector, Night/Light Switch & CTA */}
        <div className="nav-actions-group">
          {/* Night / Light Mode Switch */}
          <button
            type="button"
            onClick={onToggleMode}
            className="mode-toggle-btn"
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Night Mode'}
          >
            {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span className="mode-toggle-label">
              {mode === 'dark' ? 'Light' : 'Night'}
            </span>
          </button>

          {/* Theme Color Switcher */}
          <div className="theme-selector-pill" title="Switch ambient aura theme">
            {themes.map((t) => (
              <button
                key={t.id}
                className={`theme-dot-btn ${currentTheme === t.id ? 'active' : ''}`}
                style={{ backgroundColor: t.color }}
                onClick={() => onThemeChange(t.id)}
                aria-label={`Switch to ${t.name} theme`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCv}
            className="btn btn-secondary btn-sm nav-cv-btn"
            title="View live updated professional CV"
          >
            CV (PDF)
          </button>

          <a href="#contact" className="btn btn-primary btn-sm">
            Let's Talk <ArrowUpRight size={15} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="nav-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer open">
          <nav className="mobile-nav-links">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-secondary mobile-cta"
              onClick={() => {
                onToggleMode();
                setMobileMenuOpen(false);
              }}
            >
              {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              {mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Night Mode'}
            </button>
            <button
              type="button"
              className="btn btn-secondary mobile-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCv();
              }}
            >
              View CV (PDF)
            </button>
            <a
              href="#contact"
              className="btn btn-primary mobile-cta"
              onClick={() => setMobileMenuOpen(false)}
            >
              Let's Talk <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
