import React, { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Scene3DCanvas, SceneRouteMode } from './components/Scene3DCanvas';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { ThemeMode } from './data/portfolioData';

const ScrollAndRouteTracker: React.FC<{
  onRouteMode: (mode: SceneRouteMode) => void;
}> = ({ onRouteMode }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (pathname.startsWith('/projects')) {
      onRouteMode('projects');
    } else if (pathname.startsWith('/achievements')) {
      onRouteMode('achievements');
    } else if (pathname.startsWith('/certifications')) {
      onRouteMode('certifications');
    } else {
      onRouteMode('home');
    }
  }, [pathname, onRouteMode]);

  return null;
};

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>('paper');
  const [autoRotate, setAutoRotate] = useState(true);
  const [routeMode, setRouteMode] = useState<SceneRouteMode>('home');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <HashRouter>
      <ScrollAndRouteTracker onRouteMode={setRouteMode} />

      <div className="app-shell">
        <div className="drafting-grid" aria-hidden="true" />

        <Scene3DCanvas
          routeMode={routeMode}
          theme={theme}
          autoRotate={autoRotate}
        />

        <Navbar
          theme={theme}
          onThemeChange={setTheme}
          autoRotate={autoRotate}
          onToggleRotate={() => setAutoRotate((prev) => !prev)}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
