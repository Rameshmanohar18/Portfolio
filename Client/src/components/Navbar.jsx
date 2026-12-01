import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon, DownloadIcon } from './icons';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar({ activeId, theme, toggleTheme, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, '#home')}
        >
          <span className="navbar__monogram" aria-hidden="true">R</span>
          <span className="navbar__logo">Ramesh</span>
        </a>

        <nav className="navbar__pill" aria-label="Top navigation">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`navbar__pill-link ${isActive ? 'navbar__pill-link--active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__right">
          <button
            type="button"
            className="navbar__cv-btn"
            onClick={onOpenResume}
            aria-label="Preview and Download CV"
          >
            <DownloadIcon size={15} />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          </button>

          <button
            type="button"
            className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className={activeId === link.href.slice(1) ? 'nav-link--active' : ''}
          >
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="mobile-menu__resume-btn"
          onClick={() => {
            setMenuOpen(false);
            onOpenResume();
          }}
        >
          Download CV / Preview Resume
        </button>
      </div>
    </>
  );
}
