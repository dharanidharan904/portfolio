import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { TiltCard } from '../components/TiltCard';
import profileImage from '../assets/profile.jpg';

export const HomePage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSentMessage(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSentMessage(false), 4000);
  };

  return (
    <div className="page-stack">
      {/* HERO */}
      <section className="hero-section container">
        <div className="hero-content">
          <div className="kicker-line">
            <span className="kicker-dot" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            {PROFILE.name} —{' '}
            <span className="hero-title__lead">{PROFILE.headlineLead}</span>{' '}
            <em className="serif-emphasis">{PROFILE.headlineEmphasis}</em>
          </h1>

          <p className="hero-subtitle">{PROFILE.objective}</p>

          <div className="hero-meta">
            <span>
              <GraduationCap size={15} /> {PROFILE.degree} · {PROFILE.university}
            </span>
            <span>
              <Phone size={14} /> {PROFILE.phone}
            </span>
          </div>

          <div className="hero-actions" data-interactive="true">
            <Link to="/projects" className="btn-solid">
              <span>Explore Projects</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/certifications" className="btn-outline">
              <span>Certifications</span>
            </Link>
            <a href="#contact" className="btn-ghost">
              <Mail size={15} />
              <span>Contact</span>
            </a>
          </div>

          <div className="hero-stats">
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className="stat-cell">
                <span className="stat-cell__value">{stat.value}</span>
                <span className="stat-cell__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-aside">
          <figure className="hero-portrait-card" data-interactive="true">
            <div className="hero-portrait-frame">
              <img
                src={profileImage}
                alt={`${PROFILE.name} — ${PROFILE.shortRole}`}
                className="hero-portrait-img"
                loading="eager"
              />
            </div>
            <figcaption className="hero-portrait-caption">
              <span className="mono-tag">00 · PORTRAIT</span>
              <span className="mono-muted">{PROFILE.location}</span>
            </figcaption>
          </figure>

          <div className="hero-3d-cue">
            <span className="mono-caption">Interactive Wireframe · Drag to orbit</span>
          </div>
        </div>
      </section>

      {/* 01 // PROJECTS */}
      <section className="section container">
        <div className="section-head-row">
          <div>
            <span className="section-index">01 / PROJECTS</span>
            <h2 className="section-title">Selected Engineering Work</h2>
          </div>
          <Link to="/projects" className="text-link" data-interactive="true">
            <span>View Full Project Details</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="cards-grid cards-grid--2">
          {PROJECTS.map((project) => (
            <TiltCard key={project.id}>
              <div className="card-top-row">
                <span className="mono-tag">{project.index} · {project.category}</span>
                <span className="mono-muted">{project.focusArea}</span>
              </div>
              <h3 className="card-title">{project.title}</h3>
              <p className="card-desc">{project.summary}</p>
              <div className="chip-row">
                {project.stack.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>
              <Link to="/projects" className="card-link-row">
                <span>Inspect Architecture</span>
                <ArrowRight size={14} />
              </Link>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 02 // INTERNSHIP & EDUCATION */}
      <section className="section container">
        <div className="section-head-row">
          <div>
            <span className="section-index">02 / BACKGROUND</span>
            <h2 className="section-title">Internship &amp; Education</h2>
          </div>
        </div>

        <div className="split-grid">
          <div className="editorial-panel">
            <div className="panel-label">
              <Briefcase size={15} />
              <span>INTERNSHIP EXPERIENCE</span>
            </div>

            {INTERNSHIPS.map((intern) => (
              <div key={intern.company} className="internship-block">
                <div className="internship-block__head">
                  <h3>{intern.company}</h3>
                  <span className="tag-pill">{intern.role}</span>
                </div>
                <p className="internship-course">Course: {intern.course}</p>
                <p className="card-desc">{intern.summary}</p>
              </div>
            ))}

            <div className="divider-rule" />

            <div className="hobby-block">
              <span className="panel-sublabel">DAILY PRACTICE &amp; HOBBY</span>
              <p className="card-desc">{PROFILE.hobby}</p>
            </div>
          </div>

          <div className="editorial-panel">
            <div className="panel-label">
              <GraduationCap size={15} />
              <span>ACADEMIC RECORD</span>
            </div>

            <div className="timeline-list">
              {EDUCATION.map((entry) => (
                <div key={`${entry.institution}-${entry.period}`} className="timeline-item">
                  <div className="timeline-item__meta">
                    <span className="mono-tag">{entry.period}</span>
                    <span className="score-badge">
                      {entry.scoreLabel}: {entry.scoreValue}
                    </span>
                  </div>
                  <h4>{entry.institution}</h4>
                  <p className="card-desc">{entry.degree}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 // SKILLS */}
      <section className="section container">
        <div className="section-head-row">
          <div>
            <span className="section-index">03 / CAPABILITIES</span>
            <h2 className="section-title">Technical &amp; Soft Skills</h2>
          </div>
        </div>

        <div className="cards-grid cards-grid--2">
          {SKILL_GROUPS.map((group) => (
            <TiltCard key={group.name}>
              <div className="skill-panel-head">
                <h3>{group.name}</h3>
                <span className="mono-muted">{group.subtitle}</span>
              </div>
              <div className="skill-list">
                {group.items.map((skill) => (
                  <div key={skill.label} className="skill-list__row">
                    <span className="skill-list__name">{skill.label}</span>
                    <span className="skill-list__detail">{skill.detail}</span>
                  </div>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 04 // CERTIFICATIONS & ACHIEVEMENTS */}
      <section className="section container">
        <div className="section-head-row">
          <div>
            <span className="section-index">04 / CREDENTIALS &amp; HONORS</span>
            <h2 className="section-title">Certificates &amp; Achievements</h2>
          </div>
        </div>

        <div className="split-grid">
          <div className="editorial-panel" data-interactive="true">
            <div className="panel-head-between">
              <div className="panel-label">
                <BadgeCheck size={15} />
                <span>CERTIFICATES ({CERTIFICATIONS.length})</span>
              </div>
              <Link to="/certifications" className="text-link">
                <span>All Certificates</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="compact-index-list">
              {CERTIFICATIONS.map((cert) => (
                <Link key={cert.id} to="/certifications" className="compact-index-row">
                  <span className="mono-muted">{cert.index}</span>
                  <div className="compact-index-row__body">
                    <strong>{cert.title}</strong>
                    <span>{cert.domain}</span>
                  </div>
                  <ArrowUpRight size={15} className="row-arrow" />
                </Link>
              ))}
            </div>
          </div>

          <div className="editorial-panel" data-interactive="true">
            <div className="panel-head-between">
              <div className="panel-label">
                <Award size={15} />
                <span>ACHIEVEMENTS ({ACHIEVEMENTS.length})</span>
              </div>
              <Link to="/achievements" className="text-link">
                <span>All Achievements</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="compact-index-list">
              {ACHIEVEMENTS.map((ach) => (
                <Link key={ach.id} to="/achievements" className="compact-index-row">
                  <span className="mono-muted">{ach.index}</span>
                  <div className="compact-index-row__body">
                    <strong>{ach.title}</strong>
                    <span>{ach.organization} · {ach.badge}</span>
                  </div>
                  <ArrowUpRight size={15} className="row-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 // CONTACT */}
      <section id="contact" className="section container">
        <div className="contact-frame" data-interactive="true">
          <div className="contact-frame__info">
            <span className="section-index">05 / CONTACT</span>
            <h2 className="section-title">Get in Touch</h2>
            <p className="card-desc">
              Available for full-stack development internships, collaborative student builds, and
              software engineering opportunities.
            </p>

            <div className="contact-details-list">
              <button type="button" onClick={handleCopyEmail} className="contact-detail-btn">
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied to clipboard' : PROFILE.email}</span>
              </button>

              <a href={`tel:${PROFILE.phone}`} className="contact-detail-link">
                <Phone size={15} />
                <span>{PROFILE.phone}</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="contact-detail-link"
              >
                <Github size={15} />
                <span>{PROFILE.githubHandle}</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-detail-link"
              >
                <Linkedin size={15} />
                <span>{PROFILE.linkedinHandle}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="contact-form">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            />
            <textarea
              rows={4}
              required
              placeholder="Write a message about an internship, project, or opportunity..."
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            />
            <button type="submit" className="btn-solid btn-full">
              <Send size={15} />
              <span>{sentMessage ? 'Message Ready' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
