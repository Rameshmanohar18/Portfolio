import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return createPortal(
    <div
      className="project-modal__backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="project-modal__header">
          <div className="project-modal__title-wrap">
            <span className="project-modal__eyebrow">
              {project.category} · Case Study
            </span>
            <h2 id="project-modal-title" className="project-modal__title">
              {project.icon} {caseStudy.fullTitle || project.name}
            </h2>
            {caseStudy.subtitle && (
              <p className="project-modal__subtitle">{caseStudy.subtitle}</p>
            )}
          </div>

          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close case study modal"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        <div className="project-modal__body">
          {/* ── Documented Architecture Metrics ── */}
          {caseStudy.metrics && (
            <div className="project-modal__metrics">
              {caseStudy.metrics.map((m) => (
                <div key={m.label} className="project-modal__metric">
                  <span className="project-modal__metric-val">{m.value}</span>
                  <span className="project-modal__metric-label">{m.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* ── Overview ── */}
          <section className="project-modal__section">
            <h3>Project Overview</h3>
            <p>{caseStudy.overview}</p>
          </section>

          {/* ── Architecture ── */}
          {caseStudy.architecture && (
            <section className="project-modal__section">
              <h3>Backend Architecture</h3>
              <p className="project-modal__arch">{caseStudy.architecture}</p>
            </section>
          )}

          {/* ── Important Engineering & Security Points ── */}
          {caseStudy.engineeringDetails && (
            <section className="project-modal__section">
              <h3>{caseStudy.engineeringHeading || 'Architecture & Engineering Highlights'}</h3>
              <div className="project-modal__eng-grid">
                {caseStudy.engineeringDetails.map((item) => (
                  <div key={item.title} className="project-modal__eng-card">
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── Key Features ── */}
          {caseStudy.features && (
            <section className="project-modal__section">
              <h3>Key Features</h3>
              <ul className="project-modal__features">
                {caseStudy.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </section>
          )}

          {/* ── Full Technology Stack ── */}
          {caseStudy.stackBreakdown && (
            <section className="project-modal__section">
              <h3>Technology Stack</h3>
              <div className="project-modal__stack-grid">
                {caseStudy.stackBreakdown.map((group) => (
                  <div key={group.label} className="project-modal__stack-row">
                    <strong>{group.label}</strong>
                    <span>{group.value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── Engineering Highlights ── */}
          {caseStudy.highlights && (
            <section className="project-modal__section">
              <h3>Engineering Highlights</h3>
              <div className="project-modal__pills">
                {caseStudy.highlights.map((item) => (
                  <span key={item} className="tag tag-green">{item}</span>
                ))}
              </div>
            </section>
          )}

          {(project.liveUrl || project.githubUrl) && (
            <div className="project-modal__footer-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Live Demo ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  GitHub Repository ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
