import { useState, useEffect, useRef } from 'react';
import { CodeIcon, MonitorIcon, ZapIcon, DownloadIcon, EmailIcon } from './icons';
import { RESUME_PDF_URL, RESUME_PDF_FILENAME } from '../data/resumeData';
import './Hero.css';

const STATS = [
  { num: '2+',  label: 'Years Experience',  tip: 'Deerak Solutions & Osiz Technologies', Icon: CodeIcon },
  { num: '35%', label: 'Faster Load Time',  tip: 'Lazy loading, memoization & code splitting', Icon: ZapIcon },
  { num: '25%', label: 'Faster API Speed',  tip: 'MongoDB indexing & aggregation pipelines', Icon: MonitorIcon },
];

const ROLES = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'React.js Developer',
  'Software Developer',
  'Web3 Builder',
];

/* ── Animated node-graph canvas ── */
function NodeCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    const N = 24;
    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1.2,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0, 229, 160, ${0.11 * (1 - dist / 145)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 160, 0.36)';
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="hero__canvas" />;
}

/* ── Typewriter with delete + retype ── */
function useRoleTyper(roles, typingSpeed = 65, deletingSpeed = 35, pauseMs = 1700) {
  const [displayed, setDisplayed] = useState('');
  const [roleIdx, setRoleIdx]     = useState(0);
  const [phase, setPhase]         = useState('typing');

  useEffect(() => {
    const role = roles[roleIdx];
    let timeout;
    if (phase === 'typing') {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), typingSpeed);
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pauseMs);
      }
    } else if (phase === 'pausing') {
      setPhase('deleting');
    } else if (phase === 'deleting') {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed((d) => d.slice(0, -1)), deletingSpeed);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, roleIdx, roles, typingSpeed, deletingSpeed, pauseMs]);

  return { displayed, phase };
}

export default function Hero({ onOpenResume }) {
  const [tipIdx, setTipIdx] = useState(null);
  const photoWrapRef        = useRef(null);
  const { displayed: roleText, phase } = useRoleTyper(ROLES);

  const handlePhotoMove = (e) => {
    const wrap = photoWrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    wrap.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) scale(1.03)`;
  };

  const handlePhotoLeave = () => {
    if (photoWrapRef.current) photoWrapRef.current.style.transform = '';
  };

  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="hero__grid" />
      <NodeCanvas />

      <div className="hero__container container">
        <div className="hero__stage">

          {/* ── Left: Organic Blob Photo + Hire Pill ── */}
          <div className="hero__visual">
            <div className="hero__hire-pill">
              <span className="hero__hire-dot" />
              <span>Available for hire</span>
            </div>

            <div
              className="hero__blob-wrap"
              ref={photoWrapRef}
              onMouseMove={handlePhotoMove}
              onMouseLeave={handlePhotoLeave}
            >
              <div className="hero__blob-glow" />
              <div className="hero__blob-ring" />
              <div className="hero__blob-frame">
                <img src="/avatar.jpeg" alt="Ramesh Manohar" className="hero__photo" />
              </div>
            </div>
          </div>

          {/* ── Center: Greeting, Name, Role, Summary, CTAs ── */}
          <div className="hero__content">
            <p className="hero__greeting">Hi, I&apos;m</p>
            <h1 className="hero__name">
              <span className="hero__name-first">Ramesh</span>
              <span className="hero__name-last">Manohar</span>
            </h1>

            <div className="hero__role-line">
              <span>{roleText}</span>
              <span className={`hero__role-cursor ${phase === 'pausing' ? 'is-blink' : ''}`}>|</span>
            </div>

            <p className="hero__desc">
              I&apos;m a passionate <strong>Full Stack Developer</strong> with <strong>2+ years</strong> of
              building production-grade MERN &amp; enterprise web applications — cutting load times by{' '}
              <strong>35%</strong>, boosting API performance by <strong>25%</strong>, and shipping
              features that scale.
            </p>

            <div className="hero__cta">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, 'projects')}
                className="btn hero__btn-primary"
              >
                View My Projects →
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="btn hero__btn-outline"
              >
                <EmailIcon size={15} /> Get In Touch
              </a>
              <div className="hero__resume-group">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn hero__btn-resume"
                  aria-label="Preview and Download Resume"
                >
                  Preview CV
                </button>
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_PDF_FILENAME}
                  className="btn hero__btn-dl"
                  aria-label="Quick Download Resume PDF"
                  title="Quick Download PDF"
                >
                  <DownloadIcon size={15} /> PDF
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: Vertical Stats Card ── */}
          <aside className="hero__stats-card" aria-label="Career highlights">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`hero__stat-item ${tipIdx === i ? 'is-hovered' : ''}`}
                onMouseEnter={() => setTipIdx(i)}
                onMouseLeave={() => setTipIdx(null)}
                title={s.tip}
              >
                <span className="hero__stat-icon">
                  <s.Icon size={18} />
                </span>
                <div className="hero__stat-meta">
                  <div className="hero__stat-num">{s.num}</div>
                  <div className="hero__stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </aside>

        </div>

        <a
          href="#about"
          onClick={(e) => scrollTo(e, 'about')}
          className="hero__scroll-down"
          aria-label="Scroll down to About section"
        >
          <span className="hero__scroll-mouse">
            <span className="hero__scroll-wheel" />
          </span>
          <span>Scroll Down ⌄</span>
        </a>
      </div>
    </section>
  );
}
