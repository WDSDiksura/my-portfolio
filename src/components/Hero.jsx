import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Sparkles, Terminal, Check, Copy, Play } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import myPhoto from '../data/my.png';

// ===================================================================
// Hero Section: Dynamic Typing Effect, Animated Stats & Live Code Box
// Clean, standard React hooks with high visual appeal
// ===================================================================

export default function Hero({ onOpenCv }) {
  // Rotating Role Animation
  const [roleIndex, setRoleIndex] = useState(0);
  const [fadeState, setFadeState] = useState('fade-in');

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState('fade-out');
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
        setFadeState('fade-in');
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  // Animated Stats Counter (counts up on load)
  const [counterValues, setCounterValues] = useState(personalInfo.stats.map(() => 0));

  useEffect(() => {
    const duration = 1600;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCounterValues(
        personalInfo.stats.map((stat) => Math.min(Math.round((stat.value / steps) * step), stat.value))
      );
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Interactive Code Box State
  const [copiedCode, setCopiedCode] = useState(false);
  const [codeExecuted, setCodeExecuted] = useState(false);

  const snippet = `developer = {
    "name": "${personalInfo.name}",
    "skills": ["Software Eng", "UI/UX", "AI & ML"],
    "mission": "Intelligent Digital Solutions"
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(snippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleRunCode = () => {
    setCodeExecuted(true);
    setTimeout(() => setCodeExecuted(false), 3500);
  };

  return (
    <section className="hero-section" id="hero">
      <div className="container hero-grid">
        {/* Left Column: Introduction & Call to Actions */}
        <div className="hero-text-content">
          <div className="status-badge">
            <span className="pulse-dot"></span>
            <span>{personalInfo.status}</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            <br />
            <span className={`dynamic-role ${fadeState}`}>
              {personalInfo.roles[roleIndex]}
            </span>
          </h1>

          <p className="hero-desc">
            {personalInfo.subtitle}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={18} className="btn-arrow" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
            <button
              type="button"
              onClick={onOpenCv}
              className="btn btn-outline"
              title="View live updated professional CV"
            >
              <Download size={17} /> View / Print CV
            </button>
          </div>

          {/* Key Stats Counter with smooth numerical animation */}
          <div className="hero-stats">
            {personalInfo.stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <h4 className="gradient-text">
                  {counterValues[idx]}
                  {stat.suffix}
                </h4>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Avatar & Interactive Terminal Showcase */}
        <div className="hero-visual">
          <div className="visual-card">
            {/* Ambient Avatar Glow Background */}
            <div className="avatar-backdrop-glow" />

            {/* Profile Avatar with subtle hover depth */}
            <div className="visual-avatar-wrapper">
              <img
                src={myPhoto}
                alt={personalInfo.name}
                className="visual-avatar"
              />
              <span className="online-indicator" title="Online & ready" />
            </div>

            {/* Interactive Developer Code Card */}
            <div className="code-snippet-box">
              <div className="code-snippet-header">
                <div className="terminal-dots-wrapper">
                  <span className="window-dot red"></span>
                  <span className="window-dot yellow"></span>
                  <span className="window-dot green"></span>
                  <span className="comment">// engineer.profile.js</span>
                </div>
                <div className="code-actions">
                  <button
                    onClick={handleRunCode}
                    className="code-mini-btn"
                    title="Simulate execution"
                  >
                    <Play size={12} /> Run
                  </button>
                  <button
                    onClick={handleCopyCode}
                    className="code-mini-btn"
                    title="Copy code"
                  >
                    {copiedCode ? <Check size={12} color="#4ade80" /> : <Copy size={12} />}
                  </button>
                </div>
              </div>

              <code>
                <span className="code-var">developer</span> = &#123;
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-prop">"name"</span>: <span className="code-string">"{personalInfo.name}"</span>,
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-prop">"skills"</span>: [<span className="code-string">"Software Eng"</span>, <span className="code-string">"UI/UX"</span>, <span className="code-string">"AI &amp; ML"</span>],
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-prop">"mission"</span>: <span className="code-string">"Intelligent Digital Solutions"</span>
                <br />
                &#125;
              </code>

              {codeExecuted && (
                <div className="terminal-output-banner">
                  ⚡ Mission: &quot;Intelligent Digital Solutions&quot;
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
