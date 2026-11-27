import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer" data-interactive="true">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand__title">
            <span className="brand-mark__monogram">{PROFILE.monogram}</span>
            <span>{PROFILE.name}</span>
          </div>
          <p className="footer-brand__desc">
            {PROFILE.degree} at {PROFILE.university}. Focused on full-stack development,
            database management, and practical software engineering.
          </p>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Index</span>
          <Link to="/">Overview</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/achievements">Achievements</Link>
          <Link to="/certifications">Certifications</Link>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Contact</span>
          <a href={`mailto:${PROFILE.email}`}>
            <Mail size={14} /> {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phone}`}>
            <Phone size={14} /> {PROFILE.phone}
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <Github size={14} /> {PROFILE.githubHandle} <ArrowUpRight size={13} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={14} /> {PROFILE.linkedinHandle} <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{PROFILE.name} · {PROFILE.graduation}</span>
        <span>Drag background anywhere to rotate the 3D wireframe</span>
      </div>
    </footer>
  );
};
