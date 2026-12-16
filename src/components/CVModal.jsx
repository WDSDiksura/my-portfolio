import React, { useEffect } from 'react';
import { 
  X, Printer, Download, Mail, Phone, MapPin, Globe, 
  ExternalLink, CheckCircle2, Sparkles, BookOpen, Briefcase, Award, Code
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo, educationData, skillsData, projectsData, experienceData } from '../data/portfolioData';

// ===================================================================
// CVModal: Live, Dynamic & Professional Curriculum Vitae (CV)
// - Automatically updates whenever any data changes in portfolioData.js
// - Executive, modern, ATS-friendly professional look
// - Includes 1-click "Print / Save as PDF" button
// ===================================================================

export default function CVModal({ isOpen, onClose }) {
  // Handle ESC key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="cv-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cv-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Floating Top Control Toolbar (hidden when printing) */}
        <div className="cv-toolbar">
          <div className="cv-toolbar-left">
            <span className="cv-sync-pill">
              <Sparkles size={14} /> Auto-synced with website data
            </span>
            <span className="cv-format-note">
              Professional Standard A4 Format
            </span>
          </div>

          <div className="cv-toolbar-actions">
            <button 
              onClick={handlePrint} 
              className="btn btn-primary btn-sm cv-print-btn"
              title="Print or Save as PDF"
            >
              <Printer size={15} /> Print / Save as PDF
            </button>
            <button 
              onClick={onClose} 
              className="cv-close-btn"
              aria-label="Close CV viewer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Professional CV Paper */}
        <div className="cv-paper" id="printable-cv">
          {/* Header Section */}
          <header className="cv-header">
            <div className="cv-header-main">
              <h1 className="cv-name">{personalInfo.name}</h1>
              <p className="cv-title-tag">{personalInfo.title}</p>
            </div>

            {/* Contact Metadata Bar */}
            <div className="cv-contact-row">
              <div className="cv-contact-item">
                <Mail size={13} />
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
              <div className="cv-contact-item">
                <Phone size={13} />
                <span>{personalInfo.phone}</span>
              </div>
              <div className="cv-contact-item">
                <MapPin size={13} />
                <span>{personalInfo.location}</span>
              </div>
              <div className="cv-contact-item">
                <LinkedinIcon size={13} />
                <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
              <div className="cv-contact-item">
                <GithubIcon size={13} />
                <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </header>

          {/* 1. Professional Summary & Career Objective */}
          <section className="cv-section">
            <h2 className="cv-section-title">
              <Briefcase size={15} /> Professional Summary & Objective
            </h2>
            <p className="cv-paragraph">
              {personalInfo.professionalSummary}
            </p>
            <div className="cv-objective-highlight">
              <strong>Career Objective:</strong> {personalInfo.careerObjective}
            </div>
          </section>

          {/* 2. Education & Qualifications */}
          <section className="cv-section">
            <h2 className="cv-section-title">
              <BookOpen size={15} /> Education & Qualifications
            </h2>
            <div className="cv-education-list">
              {educationData.map((edu, idx) => (
                <div key={idx} className="cv-edu-item">
                  <div className="cv-item-header">
                    <div>
                      <h3 className="cv-item-title">{edu.degree}</h3>
                      <p className="cv-item-institution">{edu.institution}</p>
                    </div>
                    <div className="cv-item-meta">
                      <span className="cv-period">{edu.period}</span>
                      <span className="cv-status-tag">{edu.status}</span>
                    </div>
                  </div>

                  {edu.description && (
                    <p className="cv-paragraph">{edu.description}</p>
                  )}

                  {edu.relevantCoursework && edu.relevantCoursework.length > 0 && (
                    <div className="cv-coursework-group">
                      <span className="cv-sub-label">Key Skills & Focus Areas:</span>
                      <div className="cv-pills-wrap">
                        {edu.relevantCoursework.map((course, cIdx) => (
                          <span key={cIdx} className="cv-mini-pill">{course}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.academicHighlights && edu.academicHighlights.length > 0 && (
                    <ul className="cv-bullet-list">
                      {edu.academicHighlights.map((hl, hIdx) => (
                        <li key={hIdx}>
                          <CheckCircle2 size={12} className="cv-bullet-icon" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 3. Technical & Professional Skills */}
          <section className="cv-section">
            <h2 className="cv-section-title">
              <Code size={15} /> Technical & Soft Skills
            </h2>
            <div className="cv-skills-grid">
              {skillsData.map((group, sIdx) => (
                <div key={sIdx} className="cv-skill-group">
                  <h4 className="cv-skill-group-title">
                    {group.category} <span className="cv-skill-type">({group.type})</span>
                  </h4>
                  <div className="cv-skills-inline">
                    {group.skills.map((skill, kIdx) => (
                      <span key={kIdx} className="cv-skill-tag">
                        {skill.name} <span className="cv-skill-pct">({skill.level})</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Featured Software Projects */}
          <section className="cv-section">
            <h2 className="cv-section-title">
              <Sparkles size={15} /> Featured Projects (System Analysis & Implementation)
            </h2>
            <div className="cv-projects-list">
              {projectsData.slice(0, 3).map((project) => (
                <div key={project.id} className="cv-project-item">
                  <div className="cv-project-header">
                    <div>
                      <h3 className="cv-project-title">
                        {project.title} <span className="cv-project-cat">[{project.category}]</span>
                      </h3>
                    </div>
                    <div className="cv-project-links">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          Live Demo <ExternalLink size={11} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          Source Code <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>

                  {project.problem && (
                    <p className="cv-project-subtext">
                      <strong>Problem:</strong> {project.problem}
                    </p>
                  )}

                  {project.contribution && (
                    <p className="cv-project-subtext">
                      <strong>My Contribution:</strong> {project.contribution}
                    </p>
                  )}

                  <div className="cv-tools-row">
                    <strong>Tools:</strong> {project.tools ? project.tools.join(', ') : project.tags.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Experience & Activities */}
          <section className="cv-section">
            <h2 className="cv-section-title">
              <Award size={15} /> Experience, Leadership & Co-Curricular Activities
            </h2>
            <div className="cv-experience-list">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="cv-exp-item">
                  <div className="cv-item-header">
                    <div>
                      <h3 className="cv-item-title">{exp.role}</h3>
                      <p className="cv-item-institution">
                        {exp.organization} &bull; {exp.location}
                      </p>
                    </div>
                    <div className="cv-item-meta">
                      <span className="cv-period">{exp.period}</span>
                      <span className="cv-badge-cat">{exp.category}</span>
                    </div>
                  </div>
                  <p className="cv-paragraph">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
