import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Moon, Orbit, Sun, X } from 'lucide-react';
import { PROFILE, ThemeMode } from '../data/portfolioData';

interface NavbarProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  autoRotate: boolean;
  onToggleRotate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onThemeChange,
  autoRotate,
  onToggleRotate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Overview', end: true },
    { to: '/projects', label: 'Projects', end: false },
    { to: '/achievements', label: 'Achievements', end: false },
    { to: '/certifications', label: 'Certifications', end: false },
  ];

  const nextTheme: ThemeMode = theme === 'paper' ? 'charcoal' : 'paper';

  return (
    <header className="site-header" data-interactive="true">
      <div className="container site-header__inner">
        <Link to="/" className="brand-mark" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark__monogram">{PROFILE.monogram}</span>
          <span className="brand-mark__name">{PROFILE.name}</span>
        </Link>

        <nav className="primary-nav" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `primary-nav__link ${isActive ? 'primary-nav__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-controls">
          <button
            type="button"
            onClick={() => onThemeChange(nextTheme)}
            className="control-btn"
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme === 'paper' ? 'Light Paper' : 'Dark Charcoal'}`}
          >
            {theme === 'paper' ? <Moon size={14} /> : <Sun size={14} />}
            <span>{theme === 'paper' ? 'Charcoal' : 'Paper'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleRotate}
            className={`control-btn ${autoRotate ? 'control-btn--active' : ''}`}
            title={autoRotate ? 'Pause 3D Geometry Motion' : 'Resume 3D Geometry Motion'}
          >
            <Orbit size={14} />
            <span>{autoRotate ? 'Motion On' : 'Paused'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="container">
          <div className="mobile-drawer">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
