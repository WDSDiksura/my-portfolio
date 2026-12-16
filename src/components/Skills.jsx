import React, { useState } from 'react';
import { Code, Cpu, Wrench, Layers, UserCheck } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

// ===================================================================
// Skills Section: Technical and Soft Skills Presented Honestly & Clearly
// Filterable by category or skill type (Technical vs Soft)
// Aligned with TICT2252 SAD Assignment Requirements
// ===================================================================

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'App & Software Dev',
    'AI, ML & Embedded',
    'UI/UX & Tools',
    'Professional & Soft Skills'
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'App & Software Dev':
      case 'App & Software Development':
        return <Code size={20} className="cat-icon-frontend" />;
      case 'AI, ML & Embedded':
      case 'AI, ML & Embedded Systems':
        return <Cpu size={20} className="cat-icon-backend" />;
      case 'UI/UX & Tools':
      case 'UI/UX Design & Dev Tools':
        return <Wrench size={20} className="cat-icon-tools" />;
      case 'Professional & Soft Skills':
        return <UserCheck size={20} className="cat-icon-soft" />;
      default:
        return <Layers size={20} />;
    }
  };

  const filteredData = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter((group) => (group.filterKey || group.category) === selectedCategory);

  const coreTagsRow1 = [
    "Java (Android)", "C# / .NET", "Python", "C++",
    "JavaScript", "React", "SQL & MariaDB"
  ];

  const coreTagsRow2 = [
    "Figma UI/UX", "AI & Machine Learning", "Arduino & IoT",
    "Android Studio", "Visual Studio", "LINQ to SQL", "Git & GitHub"
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Skill Competencies</span>
          <h2 className="section-title">Technical & Soft Skills</h2>
          <p className="section-subtitle">
            An honest, transparent evaluation of my technical proficiencies and interpersonal professional abilities.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="category-filter-nav">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {filteredData.map((group, idx) => (
            <SpotlightCard key={idx} className="skill-category-card">
              <div className="category-header">
                <div className="category-icon-wrapper">
                  {getCategoryIcon(group.category)}
                </div>
                <div>
                  <h3 className="category-title">{group.category}</h3>
                  <span className="category-type-pill">
                    {group.type === 'technical' ? 'Technical Skillset' : 'Professional Soft Skillset'}
                  </span>
                </div>
              </div>

              <p className="category-desc-note">{group.description}</p>

              <div className="skill-bars-list">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-bar-item">
                    <div className="skill-label-row">
                      <span className="skill-name">
                        <span className="skill-emoji">{skill.icon}</span> {skill.name}
                      </span>
                      <span className="skill-percentage">{skill.level}</span>
                    </div>

                    <div className="skill-track">
                      <div
                        className="skill-fill"
                        style={{ width: skill.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Core Tech Cloud Badges */}
        <div className="tech-cloud-container">
          <h4 className="tech-cloud-title">Core Competencies & Tools at a Glance</h4>
          <div className="tech-cloud-tags" style={{ marginBottom: '0.8rem' }}>
            {coreTagsRow1.map((tag, idx) => (
              <span key={idx} className="tech-pill">
                {tag}
              </span>
            ))}
          </div>
          <div className="tech-cloud-tags">
            {coreTagsRow2.map((tag, idx) => (
              <span key={idx} className="tech-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
