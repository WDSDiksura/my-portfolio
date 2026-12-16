import React, { useState } from 'react';
import { 
  Code2, Layout, Zap, ShieldCheck, Briefcase, GraduationCap, 
  Award, Target, Compass, BookOpen, Download, FileText, CheckCircle2 
} from 'lucide-react';
import { personalInfo, experienceData, educationData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

// ===================================================================
// About Section: Professional Summary, Career Objective, Interests,
// Education with Coursework & Academic Highlights, and Experience & Activities
// Strictly aligned with TICT2252 SAD Assignment Requirements
// ===================================================================

export default function About({ onOpenCv }) {
  const [activeTab, setActiveTab] = useState('experience');

  const highlights = [
    {
      icon: <Code2 size={24} color="#6366f1" />,
      title: "Mobile & Desktop Apps",
      desc: "Engineering native Android applications in Java and robust Windows desktop software in C# with clean architecture and database integration."
    },
    {
      icon: <Zap size={24} color="#06b6d4" />,
      title: "AI & Machine Learning",
      desc: "Building intelligent, data-driven solutions and interactive AI web assistants powered by modern machine learning workflows and automation."
    },
    {
      icon: <Layout size={24} color="#a855f7" />,
      title: "UI/UX Design (Figma)",
      desc: "Crafting intuitive mobile app interfaces, wireframes, and interactive prototypes in Figma with a strong focus on visual clarity and user experience."
    },
    {
      icon: <ShieldCheck size={24} color="#22c55e" />,
      title: "Software & Embedded Systems",
      desc: "Applying sound software engineering principles alongside Arduino microcontroller prototyping to build reliable, real-world digital and IoT solutions."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">PROFILE & EXPERTISE</span>
          <h2 className="section-title">About Me & Background</h2>
          <p className="section-subtitle">
            "Bridging user-centered UI/UX design with cross-platform mobile, desktop, and AI/Machine Learning-driven software engineering."
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Professional Summary, Career Objective & Interests */}
          <div className="about-text-col">
            <div className="bio-card glass-card">
              <h3 className="about-heading">
                Professional <span className="gradient-text">Summary</span>
              </h3>
              
              <p className="bio-paragraph">
                {personalInfo.professionalSummary}
              </p>

              {/* Career Objective Callout */}
              <div className="career-objective-box">
                <div className="objective-header">
                  <Target size={18} className="objective-icon" />
                  <h4>Career Objective</h4>
                </div>
                <p className="objective-text">
                  {personalInfo.careerObjective}
                </p>
              </div>

              {/* Professional & Technical Interests */}
              <div className="interests-section">
                <div className="interests-header">
                  <Compass size={18} className="interests-icon" />
                  <h4>Core Interests & Specializations</h4>
                </div>
                <div className="about-tags">
                  {personalInfo.interests.map((interest, idx) => (
                    <span key={idx} className="about-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* CV Action Bar */}
              <div className="cv-action-card">
                <div className="cv-info">
                  <FileText size={22} className="cv-icon" />
                  <div>
                    <h5 className="cv-title">Curriculum Vitae (CV)</h5>
                    <p className="cv-desc">Updated professional resume available in PDF format.</p>
                  </div>
                </div>
                <div className="cv-btns">
                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="btn btn-secondary btn-sm"
                  >
                    View Live CV
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="btn btn-primary btn-sm"
                  >
                    <Download size={14} /> Print / Save PDF
                  </button>
                </div>
              </div>
            </div>

            {/* Feature Highlights Grid */}
            <div className="about-features-grid">
              {highlights.map((item, index) => (
                <SpotlightCard key={index} className="feature-box">
                  <div className="feature-icon-wrapper">{item.icon}</div>
                  <h4 className="feature-title">{item.title}</h4>
                  <p className="feature-desc">{item.desc}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Right Column: Experience & Activities vs Education Tabs */}
          <div className="about-journey-col">
            <div className="glass-card journey-card">
              {/* Tab Selector */}
              <div className="journey-tab-nav">
                <button
                  className={`journey-tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
                  onClick={() => setActiveTab('experience')}
                >
                  <Briefcase size={16} /> Experience & Activities
                </button>
                <button
                  className={`journey-tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                  onClick={() => setActiveTab('education')}
                >
                  <GraduationCap size={16} /> Education & Qualifications
                </button>
              </div>

              {/* Tab 1: Experience & Activities */}
              {activeTab === 'experience' && (
                <div className="timeline-container">
                  <div className="timeline">
                    {experienceData.map((item, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-marker"></div>
                        <div className="timeline-header">
                          <span className="timeline-period">{item.period}</span>
                          <span className="timeline-badge-tag">{item.category}</span>
                        </div>
                        <h4 className="timeline-role">{item.role}</h4>
                        <div className="timeline-company">
                          {item.organization} &bull; <span className="timeline-location">{item.location}</span>
                        </div>
                        <p className="timeline-desc">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Education, Relevant Coursework & Academic Highlights */}
              {activeTab === 'education' && (
                <div className="timeline-container">
                  <div className="timeline">
                    {educationData.map((item, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-marker edu-marker"></div>
                        <div className="timeline-header">
                          <span className="timeline-period">{item.period}</span>
                          <span className="timeline-status-badge">{item.status}</span>
                        </div>
                        <h4 className="timeline-role">{item.degree}</h4>
                        <div className="timeline-company">{item.institution}</div>
                        <p className="timeline-desc">{item.description}</p>

                        {/* Key Skills & Focus Areas */}
                        {item.relevantCoursework && (
                          <div className="education-detail-block">
                            <h5 className="detail-heading">
                              <BookOpen size={14} /> Key Skills & Focus Areas:
                            </h5>
                            <div className="coursework-pills">
                              {item.relevantCoursework.map((course, cIdx) => (
                                <span key={cIdx} className="coursework-pill">
                                  {course}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Academic Highlights Required by Rubric */}
                        {item.academicHighlights && (
                          <div className="education-detail-block">
                            <h5 className="detail-heading">
                              <Award size={14} /> Academic Highlights:
                            </h5>
                            <ul className="academic-highlight-list">
                              {item.academicHighlights.map((highlight, hIdx) => (
                                <li key={hIdx}>
                                  <CheckCircle2 size={13} className="check-bullet" />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
