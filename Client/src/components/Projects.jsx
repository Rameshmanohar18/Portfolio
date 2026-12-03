import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import ProjectCaseStudyModal from './ProjectCaseStudyModal';
import './Projects.css';

const PROJECTS = [
  {
    icon: '🚀',
    name: 'SkillTrack – Developer OS',
    accent: 'green',
    category: 'Full Stack',
    methodology: '5-Tier Architecture · DevSecOps',
    featured: true,
    liveUrl: null,
    githubUrl: null,
    stats: [
      { label: 'Frontend', value: '27 Pages' },
      { label: 'Backend', value: '25 Modules' },
      { label: 'API Tiers', value: '5 Layers' },
    ],
    description:
      'An enterprise-grade MERN stack Developer OS unifying skill tracking, productivity analytics, ATS resume building, job management, coding practice, and gamification. Built with TypeScript, JWT HTTP-only auth, RBAC, a 5-tier REST API, and DevSecOps CI/CD.',
    keyPoints: [
      '5-Tier Backend Architecture (Routes → Controllers → Services → Repositories → Models) across 25 modular domain APIs.',
      'Security Hardening with JWT in HTTP-only cookies, bcrypt hashing, Helmet headers, rate limiting, and RBAC admin guards.',
      '6-Template ATS Resume Builder with PDF export, job-description keyword matching, Job Tracker, and DSA practice.',
      '90-day activity heatmaps, Pomodoro focus sessions, smart background reminders, and XP/level gamification via MongoDB aggregation pipelines.',
      'Automated DevSecOps CI/CD running Gitleaks secret scanning, Semgrep SAST, Trivy container scans, npm audit, and Docker Compose.',
    ],
    tech: ['React 19', 'TypeScript', 'Node.js 22', 'Express 5', 'MongoDB', 'JWT / RBAC', 'Docker', 'DevSecOps'],
    caseStudy: {
      fullTitle: 'SkillTrack – Developer OS & Skill Challenge Tracker',
      subtitle: 'Full-Stack Developer Productivity & Career Management Platform',
      overview:
        'SkillTrack is an enterprise-grade, full-stack Developer Operating System designed to help developers manage their learning journey, track productivity, organize job applications, and accelerate interview preparation in a unified keyboard-first workspace.',
      architecture:
        'Five-tier layered backend architecture: Routes → Controllers → Services → Repositories → Models, backed by MongoDB aggregation pipelines and automated security middleware (Helmet, rate limiting, bcrypt, JWT HTTP-only cookies, and RBAC).',
      engineeringHeading: 'Architecture, Security & DevSecOps Highlights',
      engineeringDetails: [
        {
          title: 'Modular 5-Tier Backend (25 Domain Modules)',
          detail:
            'Decouples HTTP routing, request validation, business rules, Mongoose data repositories, and schema models for clean testability and separation of concerns.',
        },
        {
          title: 'Security & Access Control Layer',
          detail:
            'Combines HTTP-only JWT cookies, salted bcrypt password hashing, Helmet security headers, endpoint rate limiting, and Role-Based Access Control (RBAC) for admin routes.',
        },
        {
          title: 'Automated DevSecOps Pipeline',
          detail:
            'GitHub Actions workflow enforces Gitleaks secret detection, Semgrep static analysis (SAST), npm audit dependency checks, and Trivy Docker image vulnerability scanning.',
        },
        {
          title: 'Keyboard-First UX & Data Aggregation',
          detail:
            'Features a global command palette across 27 React 19 pages, 6-template ATS resume PDF export with JD keyword matching, and MongoDB aggregation pipelines for 90-day streak heatmaps.',
        },
      ],
      metrics: [
        { value: '27', label: 'Frontend Feature Pages' },
        { value: '25', label: 'Backend Domain Modules' },
        { value: '6', label: 'ATS Resume Templates' },
        { value: '5', label: 'Backend Architecture Layers' },
      ],
      features: [
        'Developer Dashboard with productivity analytics and progress tracking',
        'Skill & Habit Tracker with daily streaks and 90-day activity heatmaps',
        'Focus Timer and Pomodoro productivity management',
        'ATS Resume Builder with 6 templates, PDF export, and JD keyword matching',
        'Job Application Tracker and Interview Preparation Management',
        'DSA Coding Practice, Learning Roadmaps, and Technical Notes',
        'Gamification Engine with XP points, developer levels, and achievement badges',
        'Admin Dashboard with Role-Based Access Control (RBAC)',
        'Keyboard-first navigation with global command palette',
        'Automated DevSecOps pipeline (Gitleaks, Semgrep, Trivy, npm Audit)',
      ],
      stackBreakdown: [
        { label: 'Frontend', value: 'React 19, TypeScript, Vite, React Router, CSS' },
        { label: 'Backend', value: 'Node.js 22, Express.js 5, TypeScript' },
        { label: 'Database', value: 'MongoDB, Mongoose (Aggregation Pipelines)' },
        { label: 'Security', value: 'JWT, HTTP-only Cookies, bcrypt, Helmet, Rate Limiting, RBAC' },
        { label: 'DevSecOps', value: 'GitHub Actions, Gitleaks, Semgrep, Trivy, npm Audit, Docker' },
        { label: 'Deployment', value: 'Render, Vercel, Docker Compose' },
      ],
      highlights: [
        'Modular feature-based backend architecture',
        'JWT authentication & RBAC',
        'MongoDB aggregation pipelines',
        'Background smart reminders',
        'Docker-based deployment',
        'Automated security scanning',
      ],
    },
  },
  {
    icon: '⏱️',
    name: 'Time Tracker',
    accent: 'blue',
    category: 'Full Stack',
    methodology: 'Google OAuth · Socket.IO',
    featured: false,
    liveUrl: null,
    githubUrl: null,
    stats: [
      { label: 'Daily Grid', value: '48 Slots' },
      { label: 'Sync', value: 'Socket.IO' },
      { label: 'Auth', value: 'Google OAuth' },
    ],
    description:
      'Full-stack personal productivity, time management, and circadian rhythm analytics platform built with React, TypeScript, Express 5, MongoDB, and Socket.IO. Features a 48-slot (30-min) daily tracker, sleep analytics, Pomodoro deep-work sessions, CSV/PNG report exports, Google OAuth with HTTP-only JWT cookies, and read-only sharing.',
    keyPoints: [
      '48-Slot Daily Time Grid (30-minute intervals) with category tagging, notes, and wasted-time breakdown.',
      'Circadian Rhythm & Sleep Analytics tracking sleep duration, bedtime regularity, and wake-up consistency.',
      'Google OAuth 2.0 Authentication with stateless JWT sessions stored in secure HTTP-only cookies.',
      'Real-Time Synchronization & user presence powered by Socket.IO events alongside Zustand + React Query caching.',
      'CSV & PNG Report Exports (html-to-image, Web Share API), Pomodoro Web Audio alerts, and permission-controlled read-only sharing.',
    ],
    tech: ['React 18', 'TypeScript', 'Zustand', 'React Query', 'Node.js', 'Express 5', 'MongoDB', 'Socket.IO', 'Google OAuth'],
    caseStudy: {
      fullTitle: 'Time Tracker – Productivity & Circadian Rhythm Analytics',
      subtitle: 'Full-Stack Personal Productivity, Time Management & Sleep Analytics Platform',
      overview:
        'A full-stack time management and sleep analytics application enabling users to track daily activities in 30-minute intervals, analyze productivity patterns, monitor sleep schedules, and improve daily consistency through data-driven insights.',
      architecture:
        'Modular full-stack architecture with feature-based backend modules, centralized API services, Zustand + React Query client state management, and real-time WebSocket synchronization via Socket.IO.',
      engineeringHeading: 'Architecture, Security & Real-Time Engineering',
      engineeringDetails: [
        {
          title: '48-Slot Interval & Circadian Engine',
          detail:
            'Models every day into 48 half-hour intervals with category tagging, wasted-time analysis, and multi-range (daily, monthly, yearly, custom) sleep & productivity analytics.',
        },
        {
          title: 'Google OAuth 2.0 & HTTP-Only JWT Auth',
          detail:
            'Secures user sessions via Google OAuth 2.0 sign-in, HTTP-only JWT cookies, and permission-controlled read-only share links.',
        },
        {
          title: 'Real-Time Sync & State Architecture',
          detail:
            'Combines Socket.IO WebSocket events for instant tracker updates and presence with Zustand UI state and React Query server caching.',
        },
        {
          title: 'Browser APIs & Cross-Device UX',
          detail:
            'Integrates html-to-image PNG report exports, CSV downloads, Web Share & Clipboard APIs, Web Audio Pomodoro alerts, and responsive desktop/iPad Pro 13-inch/mobile layouts.',
        },
      ],
      metrics: [
        { value: '48', label: 'Daily 30-Min Slots' },
        { value: 'CSV/PNG', label: 'Report Exports' },
        { value: 'OAuth 2.0', label: 'HTTP-Only JWT' },
        { value: 'Real-Time', label: 'Socket.IO Sync' },
      ],
      features: [
        '48-Slot Daily Time Tracker (30-min intervals) with category tags & wasted-time analysis',
        'Productivity Analytics across daily, monthly, yearly, and custom date ranges',
        'Sleep & Circadian Analytics tracking duration, bedtimes, and wake-up consistency',
        'Deep Work & Pomodoro Timer with configurable intervals and Web Audio alerts',
        'Habit & Goal Management with personal goals and countdown milestones',
        'Interactive Reports exported as CSV or visual PNG cards via html-to-image',
        'Google OAuth 2.0 authentication with JWT HTTP-only cookies',
        'Real-Time Synchronization and presence updates powered by Socket.IO',
        'Permission-controlled Read-Only Sharing links for productivity summaries',
        'Responsive layouts tailored for desktop, iPad Pro 13-inch, and mobile devices',
      ],
      stackBreakdown: [
        { label: 'Frontend', value: 'React 18, TypeScript, Vite, Zustand, React Query, React Router' },
        { label: 'Backend', value: 'Node.js, Express.js 5, TypeScript, Socket.IO' },
        { label: 'Database', value: 'MongoDB, Mongoose' },
        { label: 'Auth', value: 'Google OAuth 2.0, JWT, HTTP-only Cookies' },
        { label: 'Browser APIs', value: 'html-to-image, Web Share API, Clipboard API, Web Audio API' },
        { label: 'Deployment', value: 'Vercel' },
      ],
      highlights: [
        '48-slot circadian & time grid',
        'Google OAuth 2.0 + HTTP-only JWT',
        'Socket.IO real-time sync',
        'Zustand + React Query state layer',
        'CSV & PNG report exports',
        'Read-only permission-controlled sharing',
      ],
    },
  },
  {
    icon: '🎰',
    name: 'House of Plinko',
    accent: 'green',
    category: 'Blockchain',
    methodology: 'Scrum · Agile',
    featured: false,
    liveUrl: null,
    githubUrl: null,
    stats: [
      { label: 'Real-time', value: 'Socket.io' },
      { label: 'Chains', value: 'Multi-Chain' },
      { label: 'Type', value: 'Crypto Gaming' },
    ],
    description:
      'Real-time crypto gaming application built with MERN and Socket.IO, supporting low-latency live updates and multi-chain payment integration. Features cryptocurrency deposits, coin selection, betting amounts, gameplay, wallet withdrawals, and an admin panel for managing betting amounts, fee percentages, and betting plans.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'ETH', 'BNB', 'MATIC'],
  },
  {
    icon: '🖼️',
    name: 'WOR-NFT',
    accent: 'purple',
    category: 'Blockchain',
    methodology: null,
    featured: false,
    liveUrl: null,
    githubUrl: null,
    stats: [
      { label: 'Auth', value: 'MetaMask' },
      { label: 'Stack', value: 'MERN + Web3' },
      { label: 'Type', value: 'NFT Market' },
    ],
    description:
      'Scalable NFT marketplace using MERN, Web3.js, and MetaMask authentication with smart contract integration and real-time blockchain transactions. Supports buying, selling, and trading NFTs using cryptocurrency with auctions, fixed-price listings, multiple bidding mechanisms, user profiles, owned NFT displays, and transaction history.',
    tech: ['MongoDB', 'React.js', 'Node.js', 'Express.js', 'Web3.js', 'MetaMask', 'Smart Contracts'],
  },
  {
    icon: '⚽',
    name: 'Live Scores',
    accent: 'blue',
    category: 'Full Stack',
    methodology: null,
    featured: false,
    liveUrl: null,
    githubUrl: null,
    stats: [
      { label: 'Sports', value: '9 Sports' },
      { label: 'Data', value: 'RapidAPI' },
      { label: 'Type', value: 'Sports Tracker' },
    ],
    description:
      'Real-time sports application using React.js and Node.js, integrating RapidAPI for live scores, schedules, commentary, and personalized player/team tracking. Includes live, scheduled, and completed match views across 9 sports (soccer, tennis, volleyball, badminton, golf, basketball), news sections, and live game streaming features.',
    tech: ['React.js', 'Node.js', 'RapidAPI', 'Axios'],
  },
  {
    icon: '✅',
    name: 'Habit Tracking App',
    accent: 'green',
    category: 'Frontend',
    methodology: null,
    featured: false,
    liveUrl: 'https://habit-tracking-app-nokr.vercel.app/',
    githubUrl: 'https://github.com/Rameshmanohar18/Habit_tracking-app',
    stats: [
      { label: 'Type', value: 'Productivity' },
      { label: 'Deploy', value: 'Vercel' },
      { label: 'Stack', value: 'React.js' },
    ],
    description:
      'A habit tracking application that helps users build and maintain daily habits. Users can create, track, and monitor their habits with a clean and intuitive interface. Designed to encourage consistency and productivity through visual progress tracking.',
    tech: ['React.js', 'JavaScript', 'CSS', 'Vercel', 'Custom Hooks', 'LocalStorage', 'Responsive Design'],
  },
  {
    icon: '🗂️',
    name: 'Portfolio',
    accent: 'purple',
    category: 'Frontend',
    methodology: null,
    featured: false,
    liveUrl: 'https://portfolio-g6x7.vercel.app/',
    githubUrl: 'https://github.com/Rameshmanohar18/Portfolio',
    stats: [
      { label: 'Type', value: 'Personal Site' },
      { label: 'Deploy', value: 'Vercel' },
      { label: 'Stack', value: 'React.js' },
    ],
    description:
      'A personal portfolio website showcasing my projects, skills, and experience as a full-stack developer. Built with React.js and features smooth animations, a responsive layout, and a modern design to highlight my work and professional background.',
    tech: ['React.js', 'JavaScript', 'CSS', 'Vercel', 'LocalStorage', 'Responsive Design'],
  },
];

const FILTERS = ['All', 'Frontend', 'Full Stack', 'Blockchain'];

export default function Projects() {
  const { ref, visible } = useReveal();
  const { state } = useLocation();
  const highlightedName = state?.highlightProject || null;
  const [activeFilter, setActiveFilter] = useState('All');
  const [caseStudyProject, setCaseStudyProject] = useState(null);

  useEffect(() => {
    if (!highlightedName) return;
    setActiveFilter('All');
  }, [highlightedName]);

  const filtered = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div ref={ref}>
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>Work</span>
          <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>Featured Projects</h2>
          <p className={`projects-subtitle reveal ${visible ? 'visible' : ''}`}>
            A selection of real-world products I've built end-to-end.
          </p>
        </div>

        {/* ── Filter tabs ── */}
        <div className="projects-filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`projects-filter-btn ${activeFilter === f ? 'projects-filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
              {activeFilter === f && <span className="projects-filter-btn__dot" />}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i}
              delay={i * 100}
              highlighted={highlightedName === project.name}
              onOpenCaseStudy={() => setCaseStudyProject(project)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="projects-empty">No projects in this category yet.</p>
        )}
      </div>

      <ProjectCaseStudyModal
        project={caseStudyProject}
        onClose={() => setCaseStudyProject(null)}
      />
    </section>
  );
}

function ProjectCard({ project, index, delay, highlighted, onOpenCaseStudy }) {
  const { ref, visible } = useReveal();
  const [expanded, setExpanded] = useState(Boolean(highlighted));

  useEffect(() => {
    if (!highlighted || !ref.current) return;
    setExpanded(true);
    ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [highlighted, ref]);

  const handleTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -14;
    card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-8px) scale(1.01)`;
  };
  const resetTilt = (e) => { e.currentTarget.style.transform = ''; };

  return (
    <div
      ref={ref}
      className={`project-card project-card--${project.accent} reveal ${visible ? 'visible' : ''} ${expanded ? 'project-card--expanded' : ''} ${highlighted ? 'project-card--highlighted' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
    >
      <div className="project-card__orb" />

      <div className="project-card__top">
        <div className={`project-card__icon project-card__icon--${project.accent}`}>
          {project.icon}
        </div>
        <div className="project-card__badges">
          {project.featured && <span className="project-card__featured">★ Featured</span>}
          <span className={`project-card__category project-card__category--${project.accent}`}>
            {project.category}
          </span>
          <span className={`project-card__num project-card__num--${project.accent}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </div>

      <h3 className="project-card__name">{project.name}</h3>

      {project.methodology && (
        <p className="project-card__method">
          <span className="project-card__method-icon">⚙</span>
          {project.methodology}
        </p>
      )}

      <div className="project-card__stats">
        {project.stats.map((s) => (
          <div key={s.label} className="project-card__stat">
            <span className="project-card__stat-val">{s.value}</span>
            <span className="project-card__stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className={`project-card__divider project-card__divider--${project.accent}`} />

      <p className={`project-card__desc ${expanded ? 'project-card__desc--full' : ''}`}>
        {project.description}
      </p>

      {expanded && project.keyPoints && (
        <ul className="project-card__points">
          {project.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      <div className="project-card__tags">
        {project.tech.map((t) => (
          <span key={t} className={`tag tag-${project.accent}`}>{t}</span>
        ))}
      </div>

      {(project.liveUrl || project.githubUrl || project.caseStudy) && (
        <div className="project-card__links">
          {project.caseStudy && (
            <button
              type="button"
              onClick={onOpenCaseStudy}
              className={`project-card__link project-card__link--case project-card__link--${project.accent}`}
              aria-label={`View case study for ${project.name}`}
            >
              📐 Case Study &amp; Architecture
            </button>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-card__link project-card__link--live project-card__link--${project.accent}`}
              aria-label={`Live site for ${project.name}`}
            >
              🔗 Live Site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-card__link project-card__link--github project-card__link--${project.accent}`}
              aria-label={`GitHub source for ${project.name}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              Source Code
            </a>
          )}
        </div>
      )}

      <button
        className={`project-card__toggle project-card__toggle--${project.accent}`}
        onClick={() => setExpanded(v => !v)}
        aria-label={expanded ? 'Collapse' : 'Read more'}
      >
        {expanded ? '↑ Show less' : '↓ Read more'}
      </button>
    </div>
  );
}
