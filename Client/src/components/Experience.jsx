import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';
import './Experience.css';

const EXPERIENCE = [
  {
    role: 'Software Developer',
    company: 'Deerak Solutions',
    location: 'Chennai, India',
    period: 'Aug 2026 – Nov 2026',
    bullets: [
      'Built scalable enterprise ERP web applications with TypeScript and reusable, modular component architecture using Angular, RxJS, and Angular Material.',
      'Integrated REST APIs with JWT authentication, RBAC, route guards, interceptors, and validated reactive forms.',
      'Contributed to HR, inventory, purchase, sales, order management, dashboard, and reporting modules, with a focus on performance and maintainability.',
    ],
  },
  {
    role: 'Programmer',
    company: 'Osiz Technologies Private Limited',
    location: 'Madurai, India',
    period: 'Jul 2023 – May 2025',
    bullets: [
      'Developed full-stack MERN features, building Node.js/Express.js REST APIs with JWT authentication, RBAC middleware, and centralized error handling.',
      'Reduced API response time by 25% through MongoDB indexing, query optimization, and aggregation pipelines.',
      'Improved average page load time by 35% in React.js through performance optimization: lazy loading, memoization, and code splitting.',
      'Integrated RESTful APIs and third-party services into the React.js frontend, managing complex data flows with consistent error handling.',
      'Delivered features in Agile/Scrum sprints, collaborating with senior developers on code reviews and issue resolution.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <SectionHeader label="Career" title="Work Experience" />
        <div className="exp-timeline">
          {EXPERIENCE.map((exp, i) => (
            <ExpCard key={`${exp.company}-${exp.role}`} exp={exp} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ label, title }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref}>
      <span className={`section-label reveal ${visible ? 'visible' : ''}`}>{label}</span>
      <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>{title}</h2>
    </div>
  );
}

function ExpCard({ exp, delay }) {
  const { ref, visible } = useReveal();
  const [expanded, setExpanded] = useState(false);
  const preview = exp.bullets.slice(0, 1);
  const rest    = exp.bullets.slice(1);

  return (
    <div
      ref={ref}
      className={`exp-card reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="exp-card__header">
        <div className="exp-card__role">{exp.role}</div>
        <div className="exp-card__period">{exp.period}</div>
      </div>
      <div className="exp-card__company">
        {exp.company} · {exp.location}
      </div>
      <ul className="exp-card__bullets">
        {preview.map((bullet, i) => (
          <li key={i}>{bullet}</li>
        ))}
        {rest.length > 0 && (
          <>
            <div className={`exp-card__extra ${expanded ? 'exp-card__extra--open' : ''}`}>
              {rest.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </div>
            <button
              className="exp-card__toggle"
              onClick={() => setExpanded(v => !v)}
            >
              {expanded ? '↑ Show less' : `↓ +${rest.length} more detail${rest.length > 1 ? 's' : ''}`}
            </button>
          </>
        )}
      </ul>
    </div>
  );
}
