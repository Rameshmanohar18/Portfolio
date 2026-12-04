import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './styles/global.css';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkillsBento from './components/AboutSkillsBento';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CustomCursor from './components/CustomCursor';

/* ── Welcome Intro Screen ── */
function WelcomeSplash({ done, onSkip }) {
  return (
    <div
      className={`welcome-splash ${done ? 'welcome-splash--done' : ''}`}
      onClick={onSkip}
      role="status"
      aria-label="Welcome to my portfolio"
    >
      <div className="welcome-splash__glow" aria-hidden="true" />
      <div className="welcome-splash__inner">
        <span className="welcome-splash__word welcome-splash__word--top">WELCOME</span>
        <span className="welcome-splash__mid">to my</span>
        <span className="welcome-splash__word welcome-splash__word--bot">PORTFOLIO</span>
      </div>

      <div className="welcome-splash__line-wrap" aria-hidden="true">
        <div className="welcome-splash__line" />
      </div>

      <button
        type="button"
        className="welcome-splash__skip"
        onClick={(e) => {
          e.stopPropagation();
          onSkip();
        }}
      >
        Skip →
      </button>
    </div>
  );
}

function HomePage({ onOpenResume }) {
  return (
    <>
      <Hero onOpenResume={onOpenResume} />
      <AboutSkillsBento />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <AboutSkillsBento />
      <Experience />
    </>
  );
}

export default function App() {
  const { pathname }                    = useLocation();
  const [theme, setTheme]               = useState(() => localStorage.getItem('theme') || 'dark');
  const [scrollPct, setScrollPct]       = useState(0);
  const [loaderDone, setLoaderDone]     = useState(false);
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [resumeOpen, setResumeOpen]     = useState(false);

  /* ── Welcome Intro Screen Timing ── */
  useEffect(() => {
    const t1 = setTimeout(() => setLoaderDone(true), 1750);
    const t2 = setTimeout(() => setLoaderHidden(true), 2350);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleSkipWelcome = () => {
    setLoaderDone(true);
    setTimeout(() => setLoaderHidden(true), 450);
  };

  /* ── Reset scroll on route navigation ── */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  /* ── Scroll progress ── */
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const denom = el.scrollHeight - el.clientHeight;
      const pct = denom > 0 ? (el.scrollTop / denom) * 100 : 0;
      setScrollPct(Math.min(pct, 100));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Cursor spotlight ── */
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="app-shell">
      {!loaderHidden && <WelcomeSplash done={loaderDone} onSkip={handleSkipWelcome} />}

      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />
      <div className="cursor-spotlight" />
      <CustomCursor />

      <Sidebar theme={theme} toggleTheme={toggleTheme} />

      <div className="app-main-wrap">
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />
        <main>
          <Routes>
            <Route path="/" element={<HomePage onOpenResume={() => setResumeOpen(true)} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact onOpenResume={() => setResumeOpen(true)} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer onOpenResume={() => setResumeOpen(true)} />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
