import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, FacebookIcon } from './Icons';

// ===================================================================
// Footer: Sleek Brand Footer with Scroll Progress Indicator & Local Time
// ===================================================================

export default function Footer({ onOpenCv }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('');

  // Calculate scroll progress percentage for the circular back-to-top ring
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update local time clock every minute
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const circumference = 2 * Math.PI * 18;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <footer className="footer">
      <div className="container footer-content">
        {/* Brand & Local Time */}
        <div className="footer-col footer-brand-col">
          <a href="#hero" className="footer-logo">
            <span>{personalInfo.name.split(' ')[0]}</span>
            <span className="gradient-text">{personalInfo.name.split(' ')[1] || ''}</span>
          </a>
          <p className="footer-tagline">
            Building exceptional digital experiences with clean architecture and modern animations.
          </p>
          <div className="footer-time-badge">
            <span className="time-pulse-dot" />
            <span>Local Time: {currentTime || 'Active'} (UTC)</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Navigation</h4>
          <ul className="footer-links-list">
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About & Experience</a></li>
            <li><a href="#skills">Skills & Stack</a></li>
            <li><a href="#projects">Featured Works</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <button type="button" onClick={onOpenCv} className="footer-cv-link">
                Curriculum Vitae (CV)
              </button>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Connect</h4>
          <div className="footer-social-row">
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href={personalInfo.socials.facebook} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Facebook" title="Facebook">
              <FacebookIcon size={18} />
            </a>
          </div>
          <p className="footer-status-note">
            ⚡ {personalInfo.status}
          </p>
        </div>
      </div>

      {/* Bottom Bar & Circular Progress Back to Top */}
      <div className="container footer-bottom-bar">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React 19 & Modern CSS.
        </p>

        {/* Circular Progress Back-to-Top Button */}
        <button
          onClick={scrollToTop}
          className="scroll-progress-btn"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <svg className="progress-ring" width="46" height="46">
            <circle
              className="progress-ring-bg"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="3"
              fill="transparent"
              r="18"
              cx="23"
              cy="23"
            />
            <circle
              className="progress-ring-indicator"
              stroke="url(#gradient-ring)"
              strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              r="18"
              cx="23"
              cy="23"
            />
            <defs>
              <linearGradient id="gradient-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp size={16} className="progress-arrow-icon" />
        </button>
      </div>
    </footer>
  );
}
