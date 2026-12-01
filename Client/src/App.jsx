import { useState, useEffect } from 'react';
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

/* ── Page Loader ── */
function PageLoader({ done }) {
  return (
    <div className={`page-loader ${done ? 'page-loader--done' : ''}`} aria-hidden="true">
      <div className="page-loader__inner">
        <div className="page-loader__logo">
          Ramesh<span className="page-loader__dot">.</span>dev
        </div>
        <div className="page-loader__bar-wrap">
          <div className="page-loader__bar" />
        </div>
        <p className="page-loader__label">Loading portfolio…</p>
      </div>
    </div>
  );
}

const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];

export default function App() {
  const [theme, setTheme]               = useState(() => localStorage.getItem('theme') || 'dark');
  const [scrollPct, setScrollPct]       = useState(0);
  const [loaderDone, setLoaderDone]     = useState(false);
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [activeId, setActiveId]         = useState('home');
  const [resumeOpen, setResumeOpen]     = useState(false);

  /* ── Loader ── */
  useEffect(() => {
    const t1 = setTimeout(() => setLoaderDone(true), 900);
    const t2 = setTimeout(() => setLoaderHidden(true), 1450);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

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

  /* ── Active section tracker ── */
  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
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
      {!loaderHidden && <PageLoader done={loaderDone} />}

      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />
      <div className="cursor-spotlight" />

      <Sidebar activeId={activeId} theme={theme} toggleTheme={toggleTheme} />

      <div className="app-main-wrap">
        <Navbar
          activeId={activeId}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSkillsBento />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>
        <Footer onOpenResume={() => setResumeOpen(true)} />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
