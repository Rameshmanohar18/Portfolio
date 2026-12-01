import { Link, useLocation } from 'react-router-dom';
import { UserIcon, RocketIcon, CodeIcon } from './icons';
import './AboutSkillsBento.css';

const CORE_SKILLS = [
  { name: 'React.js',     badge: '⚛',  tone: 'cyan'   },
  { name: 'Node.js',      badge: 'JS', tone: 'green'  },
  { name: 'Express.js',   badge: 'ex', tone: 'slate'  },
  { name: 'MongoDB',      badge: '🍃', tone: 'green'  },
  { name: 'JavaScript',   badge: 'JS', tone: 'gold'   },
  { name: 'TypeScript',   badge: 'TS', tone: 'blue'   },
  { name: 'Tailwind CSS', badge: '≈',  tone: 'cyan'   },
  { name: 'Git & GitHub', badge: '⌥',  tone: 'orange' },
];

export default function AboutSkillsBento() {
  const { pathname } = useLocation();
  const isAboutRoute = pathname === '/about';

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
                security, MongoDB optimization, and scalable React interfaces.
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

          {/* ── Right Card: My Skills ── */}
          <article className="bento-card bento-card--skills">
            <div className="bento-card__top">
              <div className="bento-card__header">
                <span className="bento-card__icon bento-card__icon--rocket">
                  <RocketIcon size={18} />
                </span>
                <h2 className="bento-card__title">My Skills</h2>
              </div>

              <Link to="/skills" className="bento-card__link">
                View All Skills →
              </Link>
            </div>

            <div className="bento-skills-grid">
              {CORE_SKILLS.map((skill) => (
                <Link
                  key={skill.name}
                  to="/skills"
                  className="bento-skill-tile"
                >
                  <span className={`bento-skill-badge bento-skill-badge--${skill.tone}`}>
                    {skill.badge}
                  </span>
                  <span className="bento-skill-name">{skill.name}</span>
                </Link>
              ))}
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
