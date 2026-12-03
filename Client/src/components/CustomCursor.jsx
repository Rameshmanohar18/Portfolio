import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'card' | 'text'
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle('has-custom-cursor', active);
    };

    syncCapability();
    finePointer.addEventListener('change', syncCapability);
    reducedMotion.addEventListener('change', syncCapability);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      finePointer.removeEventListener('change', syncCapability);
      reducedMotion.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const pos = {
      mouseX: window.innerWidth / 2,
      mouseY: window.innerHeight / 2,
      ringX: window.innerWidth / 2,
      ringY: window.innerHeight / 2,
    };

    let rafId;

    const animate = () => {
      pos.ringX += (pos.mouseX - pos.ringX) * 0.18;
      pos.ringY += (pos.mouseY - pos.ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.mouseX}px, ${pos.mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    const resolveTargetState = (target) => {
      if (!(target instanceof Element)) {
        setMode('default');
        setLabel('');
        return;
      }

      if (target.closest('iframe')) {
        setVisible(false);
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setMode('text');
        setLabel('');
        return;
      }

      const customLabelEl = target.closest('[data-cursor]');
      if (customLabelEl) {
        setMode('card');
        setLabel(customLabelEl.getAttribute('data-cursor') || '');
        return;
      }

      if (target.closest('.skill-pill, .bento-skill-tile')) {
        setMode('card');
        setLabel('Inspect');
        return;
      }

      if (target.closest('a, button, [role="button"], .project-card__link')) {
        setMode('pointer');
        setLabel('');
        return;
      }

      if (target.closest('.project-card, .bento-card, .exp-card, .edu-card, .contact-item')) {
        setMode('card');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const handleMove = (e) => {
      pos.mouseX = e.clientX;
      pos.mouseY = e.clientY;
      setVisible(true);
      resolveTargetState(e.target);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHidden = !visible || mode === 'text';

  return (
    <div
      className={`custom-cursor ${isHidden ? 'custom-cursor--hidden' : ''}`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`custom-cursor__ring custom-cursor__ring--${mode} ${
          pressed ? 'is-pressed' : ''
        } ${label ? 'has-label' : ''}`}
      >
        {label && <span className="custom-cursor__label">{label}</span>}
      </div>
      <div
        ref={dotRef}
        className={`custom-cursor__dot custom-cursor__dot--${mode} ${
          pressed ? 'is-pressed' : ''
        }`}
      />
    </div>
  );
}
