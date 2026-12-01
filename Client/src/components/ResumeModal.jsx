import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  RESUME_DATA,
  RESUME_PDF_URL,
  RESUME_PDF_FILENAME,
  RESUME_TXT_FILENAME,
  formatResumePlainText,
} from '../data/resumeData';
import './ResumeModal.css';

export default function ResumeModal({ open, onClose }) {
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'interactive' : 'pdf'
  );
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  const showToast = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 2200);
  };

  const handleDownloadPdf = () => {
    showToast('Downloading PDF…');
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([formatResumePlainText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = RESUME_TXT_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('TXT downloaded ✓');
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(formatResumePlainText());
      showToast('Resume copied ✓');
    } catch {
      showToast('Copy failed — please use Download');
    }
  };

  if (!open) return null;

  return createPortal(
    <div
      className="resume-modal__backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="resume-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="resume-modal__header">
          <div className="resume-modal__title-wrap">
            <span className="resume-modal__eyebrow">Curriculum Vitae</span>
            <h2 id="resume-modal-title" className="resume-modal__title">
              Ramesh M — Resume
            </h2>
          </div>

          <div className="resume-modal__actions">
            <a
              href={RESUME_PDF_URL}
              download={RESUME_PDF_FILENAME}
              onClick={handleDownloadPdf}
              className="btn btn-primary resume-modal__btn"
            >
              <DownloadSvg /> Download PDF
            </a>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="btn btn-outline resume-modal__btn"
              title="Download plain-text ATS-friendly resume"
            >
              TXT
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="btn btn-outline resume-modal__btn"
              title="Copy full resume text to clipboard"
            >
              Copy Text
            </button>
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline resume-modal__btn"
              title="Open PDF in a new browser tab"
            >
              Open Tab
            </a>
            <button
              type="button"
              className="resume-modal__close"
              onClick={onClose}
              aria-label="Close resume modal"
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
          </div>
        </header>

        <div className="resume-modal__toolbar">
          <div className="resume-modal__tabs" role="tablist" aria-label="Resume view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pdf'}
              className={`resume-modal__tab ${viewMode === 'pdf' ? 'resume-modal__tab--active' : ''}`}
              onClick={() => setViewMode('pdf')}
            >
              PDF Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'interactive'}
              className={`resume-modal__tab ${viewMode === 'interactive' ? 'resume-modal__tab--active' : ''}`}
              onClick={() => setViewMode('interactive')}
            >
              Interactive View
            </button>
          </div>

          {statusMsg ? (
            <span className="resume-modal__status" role="status">
              {statusMsg}
            </span>
          ) : (
            <span className="resume-modal__hint">
              1-page PDF · Updated with Deerak Solutions &amp; Osiz Technologies
            </span>
          )}
        </div>

        <div className="resume-modal__body">
          {viewMode === 'pdf' ? (
            <>
              <iframe
                src={`${RESUME_PDF_URL}#view=FitH`}
                title="Ramesh M Resume PDF"
                className="resume-modal__frame"
              />
              <p className="resume-modal__fallback">
                On mobile or if preview doesn&apos;t load, switch to{' '}
                <button
                  type="button"
                  className="resume-modal__fallback-btn"
                  onClick={() => setViewMode('interactive')}
                >
                  Interactive View
                </button>{' '}
                or{' '}
                <a href={RESUME_PDF_URL} download={RESUME_PDF_FILENAME}>
                  download the PDF directly
                </a>
                .
              </p>
            </>
          ) : (
            <div className="resume-sheet">
              <div className="resume-sheet__top">
                <h3 className="resume-sheet__name">{RESUME_DATA.name}</h3>
                <p className="resume-sheet__role">{RESUME_DATA.title}</p>
                <p className="resume-sheet__meta">
                  {RESUME_DATA.phone} · {RESUME_DATA.location} ·{' '}
                  <a href={`mailto:${RESUME_DATA.email}`}>{RESUME_DATA.email}</a> ·{' '}
                  <a href={RESUME_DATA.linkedin} target="_blank" rel="noopener noreferrer">
                    {RESUME_DATA.linkedinDisplay}
                  </a>
                </p>
              </div>

              <div className="resume-sheet__section">
                <h4>Summary</h4>
                <p>{RESUME_DATA.summary}</p>
              </div>

              <div className="resume-sheet__section">
                <h4>Experience</h4>
                {RESUME_DATA.experience.map((exp) => (
                  <div key={`${exp.company}-${exp.role}`} className="resume-sheet__item">
                    <div className="resume-sheet__row">
                      <strong>{exp.role}</strong>
                      <span>{exp.period}</span>
                    </div>
                    <div className="resume-sheet__subrow">
                      <span>{exp.company}</span>
                      <span>{exp.location}</span>
                    </div>
                    <ul>
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="resume-sheet__section">
                <h4>Projects</h4>
                {RESUME_DATA.projects.map((proj) => (
                  <div key={proj.name} className="resume-sheet__item">
                    <div className="resume-sheet__row">
                      <strong>{proj.name}</strong>
                      <span className="resume-sheet__stack">{proj.stack}</span>
                    </div>
                    <ul>
                      {proj.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="resume-sheet__section">
                <h4>Skills</h4>
                <div className="resume-sheet__skills">
                  {RESUME_DATA.skills.map((s) => (
                    <div key={s.label} className="resume-sheet__skill-row">
                      <strong>{s.label}:</strong> <span>{s.items}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="resume-sheet__section">
                <h4>Education &amp; Certifications</h4>
                {RESUME_DATA.education.map((edu) => (
                  <div key={edu.degree} className="resume-sheet__row">
                    <span>
                      <strong>{edu.degree}</strong>, {edu.school} (CGPA: {edu.cgpa})
                    </span>
                    <span>{edu.period}</span>
                  </div>
                ))}
                {RESUME_DATA.certifications.map((c) => (
                  <div key={c.name} className="resume-sheet__row">
                    <span>{c.name}</span>
                    <span>{c.period}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

function DownloadSvg() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
