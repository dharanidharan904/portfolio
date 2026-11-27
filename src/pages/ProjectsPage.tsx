import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Github, Layers, Search, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { TiltCard } from '../components/TiltCard';

const CATEGORIES = ['All', 'Database Systems', 'Security & Blockchain'] as const;

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="page-stack container subpage-pad">
      <div className="subpage-hero">
        <Link to="/" className="back-link" data-interactive="true">
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <span className="section-index">01 / PROJECTS</span>
        <h1 className="subpage-title">
          Engineering <em className="serif-emphasis">Projects</em>
        </h1>
        <p className="subpage-desc">
          Database-driven and security-focused systems built using PostgreSQL, user authentication,
          and blockchain integration. Select any project to inspect its structure.
        </p>

        <div className="filter-toolbar" data-interactive="true">
          <div className="filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`filter-pill ${selectedCategory === cat ? 'filter-pill--active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="cards-grid cards-grid--2">
        {filtered.map((project) => (
          <TiltCard key={project.id} onClick={() => setActiveProject(project)}>
            <div className="card-top-row">
              <span className="mono-tag">{project.index} · {project.category}</span>
              <span className="mono-muted">{project.focusArea}</span>
            </div>

            <h2 className="card-title">{project.title}</h2>
            <p className="card-desc">{project.summary}</p>

            <div className="chip-row">
              {project.stack.map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="card-footer-actions">
              <span className="card-link-row">
                <span>View Details</span>
                <Layers size={14} />
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="icon-link"
                onClick={(e) => e.stopPropagation()}
                aria-label="GitHub Profile"
              >
                <Github size={15} />
              </a>
            </div>
          </TiltCard>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No projects matched &ldquo;{query}&rdquo;.</p>
        </div>
      )}

      <div className="cross-nav-bar" data-interactive="true">
        <Link to="/achievements" className="cross-nav-card">
          <div>
            <span className="section-index">NEXT</span>
            <strong>Achievements &amp; Recognition</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
        <Link to="/certifications" className="cross-nav-card">
          <div>
            <span className="section-index">INDEX</span>
            <strong>Technical Certifications</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
          data-interactive="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
            >
              <X size={17} />
            </button>

            <span className="mono-tag">
              {activeProject.index} · {activeProject.category}
            </span>
            <h2 className="modal-title">{activeProject.title}</h2>
            <p className="modal-tagline">{activeProject.tagline}</p>

            <div className="modal-section">
              <h4>Problem</h4>
              <p>{activeProject.problem}</p>
            </div>

            <div className="modal-section">
              <h4>Implementation</h4>
              <p>{activeProject.solution}</p>
            </div>

            <div className="modal-section">
              <h4>Key Components</h4>
              <ul className="modal-list">
                {activeProject.architecture.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="chip-row">
              {activeProject.stack.map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-solid"
              >
                <Github size={15} />
                <span>View GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
