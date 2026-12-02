import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserIcon, RocketIcon, CodeIcon } from './icons';
import './AboutSkillsBento.css';

const SKILL_TABS = {
  core: [
    { name: 'React.js',     badge: '⚛',  tone: 'cyan',  detail: 'SPA, Hooks, Lazy Loading' },
    { name: 'Node.js',      badge: 'JS', tone: 'green', detail: 'REST APIs, Middleware' },
    { name: 'Express.js',   badge: 'ex', tone: 'slate', detail: 'Routing, RBAC, Auth' },
    { name: 'MongoDB',      badge: '🍃', tone: 'green', detail: 'Indexing & Pipelines' },
    { name: 'JavaScript',   badge: 'JS', tone: 'gold',  detail: 'ES6+, Async Patterns' },
    { name: 'TypeScript',   badge: 'TS', tone: 'blue',  detail: 'Type-Safe Architecture' },
    { name: 'Tailwind CSS', badge: '≈',  tone: 'cyan',  detail: 'Responsive Design' },
    { name: 'Angular',      badge: 'A',  tone: 'red',   detail: 'RxJS, ERP Modules' },
  ],
  tools: [
    { name: 'Docker',       badge: '🐳', tone: 'blue',   detail: 'Containerization' },
    { name: 'AWS',          badge: '☁',  tone: 'gold',   detail: 'EC2, S3, Cloud Deploy' },
    { name: 'Postman',      badge: 'PM', tone: 'orange', detail: 'API Testing & Docs' },
    { name: 'Git',          badge: '⌥',  tone: 'orange', detail: 'Version Control' },
    { name: 'SonarQube',    badge: 'SQ', tone: 'cyan',   detail: 'Security & Code Quality' },
    { name: 'GitHub',       badge: 'GH', tone: 'slate',  detail: 'PRs, Reviews, Workflows' },
    { name: 'Vitest',       badge: '⚡', tone: 'green',  detail: 'Unit Testing' },
    { name: 'Jira',         badge: 'JR', tone: 'blue',   detail: 'Agile / Scrum Sprints' },
  ],
};

export default function AboutSkillsBento() {
  const { pathname } = useLocation();
  const isAboutRoute = pathname === '/about';
  const [activeTab, setActiveTab] = useState('core');
  const [selectedTool, setSelectedTool] = useState(null);

  const activeSkills = SKILL_TABS[activeTab];

  return (
    <section id="about" className="bento-section">
      <div className="container">
        <div className="bento-grid">

          {/* ── Left Card: About Me ── */}
          <article className="bento-card bento-card--about">
            <div className="bento-card__body">
              <div className="bento-card__header">
                <span className="bento-card__icon">
                  <UserIcon size={18} />
                </span>
                <h2 className="bento-card__title">About Me</h2>
              </div>

              <p className="bento-card__text">
                I&apos;m a <strong>Full Stack Developer</strong> with <strong>2+ years</strong> of
                experience building high-performance MERN stack and enterprise ERP web
                applications across <strong>Deerak Solutions</strong> and{' '}
                <strong>Osiz Technologies</strong>. I specialize in clean architecture, JWT/RBAC
                security, MongoDB optimization, Docker/AWS workflows, and SonarQube code quality.
              </p>

              <Link
                to={isAboutRoute ? '/experience' : '/about'}
                className="bento-card__btn"
              >
                {isAboutRoute ? 'View Work Experience →' : 'Know More About Me →'}
              </Link>
            </div>

            <div className="bento-laptop" aria-hidden="true">
              <div className="bento-laptop__screen">
                <CodeIcon size={32} />
              </div>
              <div className="bento-laptop__base" />
              <div className="bento-laptop__glow" />
            </div>
          </article>

          {/* ── Right Card: My Skills with Interactive Tab Switcher ── */}
          <article className="bento-card bento-card--skills">
            <div className="bento-card__top">
              <div className="bento-card__header">
                <span className="bento-card__icon bento-card__icon--rocket">
                  <RocketIcon size={18} />
                </span>
                <h2 className="bento-card__title">My Skills</h2>
              </div>

              <div className="bento-card__controls">
                <div className="bento-tabs" role="tablist" aria-label="Skill categories">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'core'}
                    className={`bento-tab ${activeTab === 'core' ? 'bento-tab--active' : ''}`}
                    onClick={() => { setActiveTab('core'); setSelectedTool(null); }}
                  >
                    Core Stack
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'tools'}
                    className={`bento-tab ${activeTab === 'tools' ? 'bento-tab--active' : ''}`}
                    onClick={() => { setActiveTab('tools'); setSelectedTool(null); }}
                  >
                    Tools &amp; Security
                  </button>
                </div>

                <Link to="/skills" className="bento-card__link">
                  View All →
                </Link>
              </div>
            </div>

            <div className="bento-skills-grid">
              {activeSkills.map((skill) => {
                const isSelected = selectedTool?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedTool(isSelected ? null : skill)}
                    className={`bento-skill-tile ${isSelected ? 'bento-skill-tile--selected' : ''}`}
                    title={skill.detail}
                  >
                    <span className={`bento-skill-badge bento-skill-badge--${skill.tone}`}>
                      {skill.badge}
                    </span>
                    <span className="bento-skill-name">{skill.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="bento-skill-status">
              {selectedTool ? (
                <>
                  <span>
                    <strong>{selectedTool.name}</strong> — {selectedTool.detail}
                  </span>
                  <Link to="/skills" className="bento-card__link">
                    Explore toolkit →
                  </Link>
                </>
              ) : (
                <span className="bento-skill-hint">
                  Tip: Click any tile to inspect or switch to Tools &amp; Security
                </span>
              )}
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
