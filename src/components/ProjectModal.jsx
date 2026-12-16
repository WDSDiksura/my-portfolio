import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, UserCheck, Wrench, Image as ImageIcon } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

// ===================================================================
// ProjectModal: Interactive Project Deep-Dive Modal
// Specifically structured to display TICT2252 SAD criteria:
// - Problem
// - Contribution
// - Tools
// - Screenshots
// - Links
// ===================================================================

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-window glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Modal Header Screenshot */}
        <div className="modal-image-wrapper">
          <img src={project.image} alt={project.title} className="modal-image" />
          <span className="project-category-tag">{project.category}</span>
          <span className="screenshot-badge">
            <ImageIcon size={13} /> Project Screenshot
          </span>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-long-desc">{project.longDescription || project.description}</p>

          {/* SAD Requirement: Problem Statement */}
          {project.problem && (
            <div className="modal-requirement-card problem-card">
              <div className="req-card-header">
                <AlertCircle size={17} className="req-icon req-problem-icon" />
                <h4>Problem Statement:</h4>
              </div>
              <p className="req-card-text">{project.problem}</p>
            </div>
          )}

          {/* SAD Requirement: My Contribution */}
          {project.contribution && (
            <div className="modal-requirement-card contribution-card">
              <div className="req-card-header">
                <UserCheck size={17} className="req-icon req-contribution-icon" />
                <h4>My Contribution & Role:</h4>
              </div>
              <p className="req-card-text">{project.contribution}</p>
            </div>
          )}

          {/* SAD Requirement: Tools Used */}
          <div className="modal-tech-stack">
            <h4 className="modal-section-title">
              <Wrench size={16} /> Tools & Technologies Used:
            </h4>
            <div className="project-tags">
              {project.tools ? (
                project.tools.map((tool, idx) => (
                  <span key={idx} className="tag-badge tool-pill">
                    {tool}
                  </span>
                ))
              ) : (
                project.tags.map((tag, idx) => (
                  <span key={idx} className="tag-badge tool-pill">
                    {tag}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Key Highlights / Features */}
          {project.features && project.features.length > 0 && (
            <div className="modal-features-section">
              <h4 className="modal-section-title">Key Architectural Highlights:</h4>
              <ul className="modal-feature-list">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="modal-feature-item">
                    <CheckCircle size={16} className="feature-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* SAD Requirement: Links (LinkedIn & Source Code) */}
          <div className="modal-actions">
            <a
              href={project.linkedinUrl || project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary project-action-btn"
            >
              <LinkedinIcon size={16} /> View in LinkedIn
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary project-action-btn"
              >
                <GithubIcon size={16} /> GitHub Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
