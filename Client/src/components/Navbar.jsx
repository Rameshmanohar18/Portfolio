import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SunIcon, MoonIcon, DownloadIcon } from './icons';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',       to: '/' },
  { label: 'About',      to: '/about' },
  { label: 'Skills',     to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects',   to: '/projects' },
  { label: 'Education',  to: '/education' },
  { label: 'Contact',    to: '/contact' },
];

export default function Navbar({ theme, toggleTheme, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar navbar--scrolled">
        <Link
          to="/"
          className="navbar__brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="navbar__monogram" aria-hidden="true">R</span>
          <span className="navbar__logo">Ramesh</span>
        </Link>

        <nav className="navbar__pill" aria-label="Top navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `navbar__pill-link ${isActive ? 'navbar__pill-link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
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
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? 'nav-link--active' : '')}
          >
            {link.label}
          </NavLink>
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
