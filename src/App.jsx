import { useEffect, useMemo, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import PageTransition from './components/PageTransition.jsx';
import FirstVisitGate from './components/FirstVisitGate.jsx';
import { navLinks } from './data/siteData.js';
import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Problems from './pages/Problems.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import Team from './pages/Team.jsx';
import TeamDetail from './pages/TeamDetail.jsx';
import Developers from './pages/Developers.jsx';
import Magazine from './pages/Magazine.jsx';
import Achievements from './pages/Achievements.jsx';
import Blog from './pages/Blog.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('mathTheme') || 'dark');
  const [phase, setPhase] = useState('idle');
  const [target, setTarget] = useState('/');
  const [gatePassed, setGatePassed] = useState(() => localStorage.getItem('mobiusGatePassed') === 'true');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('mathTheme', theme);
  }, [theme]);

  const targetLabel = useMemo(() => navLinks.find(n => n.path === target)?.label || 'Selected page', [target]);

  const transitionTo = (path) => {
    if (path === location.pathname || phase !== 'idle') return;
    setTarget(path);
    setPhase('integrating');
    window.setTimeout(() => navigate(path), 420);
    window.setTimeout(() => setPhase('differentiating'), 520);
    window.setTimeout(() => setPhase('idle'), 1120);
  };

  if (!gatePassed) {
    return <FirstVisitGate onComplete={() => setGatePassed(true)} />;
  }

  return (
    <>
      <Layout theme={theme} toggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} onNavigate={transitionTo}>
        <div className={phase === 'integrating' ? 'page-shell compressing' : phase === 'differentiating' ? 'page-shell differentiating-in' : 'page-shell'}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/problems" element={<Problems />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/team" element={<Team />} />
            <Route path="/team/:teamSlug" element={<TeamDetail />} />
            <Route path="/developers" element={<Developers />} />
            <Route path="/magazine" element={<Magazine />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Layout>
      <PageTransition phase={phase} targetLabel={targetLabel} mode="simple" />
    </>
  );
}
