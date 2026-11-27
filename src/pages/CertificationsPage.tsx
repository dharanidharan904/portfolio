import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';
import { TiltCard } from '../components/TiltCard';

const DOMAINS = ['All', 'Academic & Core', 'Programming', 'Productivity'] as const;

export const CertificationsPage: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const filtered = useMemo(() => {
    return CERTIFICATIONS.filter(
      (cert) => selectedDomain === 'All' || cert.domain === selectedDomain
    );
  }, [selectedDomain]);

  return (
    <div className="page-stack container subpage-pad">
      <div className="subpage-hero">
        <Link to="/" className="back-link" data-interactive="true">
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </Link>

        <span className="section-index">03 / CERTIFICATIONS</span>
        <h1 className="subpage-title">
          Technical <em className="serif-emphasis">Certifications</em>
        </h1>
        <p className="subpage-desc">
          Completed certifications across NPTEL engineering coursework, Java, Python, and Microsoft
          Excel.
        </p>

        <div className="filter-toolbar" data-interactive="true">
          <div className="filter-pills">
            {DOMAINS.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`filter-pill ${selectedDomain === domain ? 'filter-pill--active' : ''}`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="cards-grid cards-grid--2">
        {filtered.map((cert) => (
          <TiltCard key={cert.id} onClick={() => setActiveCert(cert)}>
            <div className="card-top-row">
              <span className="mono-tag">{cert.index} · {cert.domain}</span>
              <span className="status-badge">
                <BadgeCheck size={13} />
                {cert.status}
              </span>
            </div>

            <h2 className="card-title">{cert.title}</h2>
            <p className="card-org">{cert.issuer}</p>
            <p className="card-desc">{cert.description}</p>

            <div className="chip-row">
              {cert.skills.map((skill) => (
                <span key={skill} className="tag-pill">
                  {skill}
                </span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="cross-nav-bar" data-interactive="true">
        <Link to="/projects" className="cross-nav-card">
          <div>
            <span className="section-index">INDEX</span>
            <strong>Engineering Projects</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
        <Link to="/achievements" className="cross-nav-card">
          <div>
            <span className="section-index">INDEX</span>
            <strong>Achievements &amp; Recognition</strong>
          </div>
          <ArrowRight size={16} />
        </Link>
      </div>

      {activeCert && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveCert(null)}
          data-interactive="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveCert(null)}
              aria-label="Close modal"
            >
              <X size={17} />
            </button>

            <span className="mono-tag">
              {activeCert.domain} · {activeCert.status}
            </span>
            <h2 className="modal-title">{activeCert.title}</h2>
            <p className="modal-tagline">{activeCert.issuer}</p>

            <div className="modal-section">
              <h4>Summary</h4>
              <p>{activeCert.description}</p>
            </div>

            <div className="chip-row">
              {activeCert.skills.map((skill) => (
                <span key={skill} className="tag-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
