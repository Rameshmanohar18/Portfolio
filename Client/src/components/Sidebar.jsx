import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  UserIcon,
  CodeIcon,
  BriefcaseIcon,
  FolderIcon,
  GraduationIcon,
  EmailIcon,
  SunIcon,
  MoonIcon,
} from './icons';
import './Sidebar.css';

const SIDEBAR_ITEMS = [
  { to: '/',           label: 'Home',       Icon: HomeIcon },
  { to: '/about',      label: 'About',      Icon: UserIcon },
  { to: '/skills',     label: 'Skills',     Icon: CodeIcon },
  { to: '/experience', label: 'Experience', Icon: BriefcaseIcon },
  { to: '/projects',   label: 'Projects',   Icon: FolderIcon },
  { to: '/education',  label: 'Education',  Icon: GraduationIcon },
  { to: '/contact',    label: 'Contact',    Icon: EmailIcon },
];

export default function Sidebar({ theme, toggleTheme }) {
  return (
    <aside className="sidebar" aria-label="Primary sidebar navigation">
      <div className="sidebar__profile">
        <div className="sidebar__avatar-wrap">
          <img src="/avatar.jpeg" alt="Ramesh Manohar" className="sidebar__avatar" />
        </div>
        <div className="sidebar__name">
          <span>Ramesh</span>
          <span className="sidebar__name-accent">Manohar</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        {SIDEBAR_ITEMS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <span className="sidebar__link-icon">
              <Icon size={16} />
            </span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__theme-wrap">
        <button
          type="button"
          className={`sidebar__theme-pill ${theme === 'light' ? 'sidebar__theme-pill--light' : ''}`}
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          <span className={`sidebar__theme-opt ${theme === 'light' ? 'is-active' : ''}`}>
            <SunIcon size={14} />
          </span>
          <span className={`sidebar__theme-opt ${theme === 'dark' ? 'is-active' : ''}`}>
            <MoonIcon size={14} />
          </span>
        </button>
      </div>

      <div className="sidebar__footer">
        <span className="sidebar__footer-line">– Let&apos;s Build</span>
        <span className="sidebar__footer-line sidebar__footer-line--sub">
          Something Great 🚀
        </span>
      </div>
    </aside>
  );
}
