import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';
import { TiltCard } from '../components/TiltCard';

const CATEGORIES = ['All', 'Sports & Co-Curricular', 'Academic'] as const;

export const AchievementsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeAchievement, setActiveAchievement] = useState<AchievementItem | null>(null);

  const filtered = useMemo(() => {
    return ACHIEVEMENTS.filter(
      (item) => selectedCategory === 'All' || item.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="page-stack container subpage-pad">
      <div className="subpage-hero">
        <Link to="/" className="back-link" data-interactive="true">
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <span className="section-index">02 / ACHIEVEMENTS</span>
        <h1 className="subpage-title">
          Achievements &amp; <em className="serif-emphasis">Recognition</em>
        </h1>
        <p className="subpage-desc">
          Highlights across competitive district-level sports and consistent academic performance in
          Computer Science and Engineering.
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
        </div>
      </div>

      <div className="cards-grid cards-grid--2">
        {filtered.map((item) => (
          <TiltCard key={item.id} onClick={() => setActiveAchievement(item)}>
            <div className="card-top-row">
              <span className="mono-tag">{item.index} · {item.badge}</span>
              <span className="mono-muted">{item.period}</span>
            </div>

            <h2 className="card-title">{item.title}</h2>
            <p className="card-org">{item.organization}</p>
            <p className="card-desc">{item.description}</p>

            <ul className="highlight-mini-list">
              {item.highlights.map((h) => (
                <li key={h}>
                  <CheckCircle2 size={14} className="accent-icon" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        ))}
      </div>

      <div className="cross-nav-bar" data-interactive="true">
        <Link to="/projects" className="cross-nav-card">
          <div>
            <span className="section-index">PREVIOUS</span>
            <strong>Engineering Projects</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
        <Link to="/certifications" className="cross-nav-card">
          <div>
            <span className="section-index">NEXT</span>
            <strong>Technical Certifications</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
      </div>

      {activeAchievement && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveAchievement(null)}
          data-interactive="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveAchievement(null)}
              aria-label="Close modal"
            >
              <X size={17} />
            </button>

            <span className="mono-tag">
              {activeAchievement.badge} · {activeAchievement.period}
            </span>
            <h2 className="modal-title">{activeAchievement.title}</h2>
            <p className="modal-tagline">{activeAchievement.organization}</p>

            <div className="modal-section">
              <h4>Overview</h4>
              <p>{activeAchievement.description}</p>
            </div>

            <div className="modal-section">
              <h4>Highlights</h4>
              <ul className="modal-list">
                {activeAchievement.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
