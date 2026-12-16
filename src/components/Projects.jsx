import React, { useState } from 'react';
import { Eye, Sparkles, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import ProjectModal from './ProjectModal';

// ===================================================================
// Projects Section: At Least 3 Real Projects with:
// - Problem Statement
// - Individual Contribution
// - Tools Used
// - Screenshots
// - Working Links (Demo & GitHub)
// Aligned with TICT2252 SAD Assignment Requirements
// ===================================================================

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Mobile & Desktop', 'AI & Web', 'IoT & Hardware', 'UI/UX Design'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((item) => item.category === activeFilter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">SOFTWARE ENGINEERING & INNOVATION</span>
          <h2 className="section-title">Engineered Projects</h2>
          <p className="section-subtitle">
            Showcasing end-to-end problem solving, UI/UX design, software architecture, and deployed mobile, desktop, AI, and IoT solutions.
          </p>
        </div>

        {/* Category Filters */}
        <div className="project-filters">
          {categories.map((category) => {
            const count = category === 'All'
              ? projectsData.length
              : projectsData.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                <span>{category}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              {/* Thumbnail Container (Screenshot) */}
              <div className="project-thumbnail-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-thumbnail"
                  loading="lazy"
                />
                
                {/* Featured Ribbon */}
                {project.featured && (
                  <span className="featured-badge">
                    <Sparkles size={13} /> Featured
                  </span>
                )}

                <span className="project-category-tag">{project.category}</span>

                {/* Hover Quick Action Overlay */}
                <div className="thumbnail-overlay">
                  <span className="overlay-btn">
                    <Eye size={16} /> View Details & SAD Model
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>

                {/* Problem Snapshot */}
                {project.problem && (
                  <div className="card-problem-snippet">
                    <span className="card-meta-label">
                      <AlertCircle size={13} /> Problem:
                    </span>
                    <p className="card-meta-desc">
                      {project.problem}
                    </p>
                  </div>
                )}

                <p className="project-desc">{project.description}</p>

                {/* Tools Used */}
                <div className="project-tags">
                  {(project.tools || project.tags).map((tool, tIdx) => (
                    <span key={tIdx} className="tag-badge">
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="project-links" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={project.linkedinUrl || project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm project-action-btn"
                    title="View in LinkedIn"
                  >
                    <LinkedinIcon size={14} /> LinkedIn
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm project-action-btn"
                      title="Source Code"
                    >
                      <GithubIcon size={14} /> Code
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn btn-outline btn-sm details-btn project-action-btn"
                  >
                    SAD Details
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Deep-Dive Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
