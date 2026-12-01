import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './ResumeModal.css';

const RESUME_URL = '/Ramesh_M_MERN_Stack_Dev_2YOE.pdf';
const RESUME_FILENAME = 'Ramesh_M_MERN_Stack_Dev_2YOE.pdf';

export default function ResumeModal({ open, onClose }) {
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
              Ramesh Manohar — Resume
            </h2>
          </div>

          <div className="resume-modal__actions">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline resume-modal__btn"
            >
              Open Tab
            </a>
            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              className="btn btn-primary resume-modal__btn"
            >
              Download PDF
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

        <div className="resume-modal__body">
          <iframe
            src={`${RESUME_URL}#view=FitH`}
            title="Ramesh Manohar Resume PDF"
            className="resume-modal__frame"
          />
          <p className="resume-modal__fallback">
            If the preview does not load in your browser,{' '}
            <a href={RESUME_URL} download={RESUME_FILENAME}>
              download the PDF directly
            </a>
            .
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
