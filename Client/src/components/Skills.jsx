import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import { SKILL_CATEGORIES, SKILL_FILTERS } from '../data/skillsData';
import {
  MonitorIcon,
  ServerIcon,
  DatabaseIcon,
  ShieldIcon,
  ToolIcon,
  CodeIcon,
  SearchIcon,
} from './icons';
import './Skills.css';

const CATEGORY_ICONS = {
  frontend: MonitorIcon,
  backend: ServerIcon,
  database: DatabaseIcon,
  security: ShieldIcon,
  tools: ToolIcon,
  practices: CodeIcon,
};

const LEVEL_OPTIONS = ['All Levels', 'Core', 'Working Knowledge'];

const PROJECT_ROUTES = {
  'Enterprise ERP Modules': { to: '/experience', state: null },
};

export default function Skills() {
  const { ref, visible } = useReveal();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All Levels');
  const [selected, setSelected] = useState(() => ({
    category: SKILL_CATEGORIES[0],
    skill: SKILL_CATEGORIES[0].skills[0],
  }));

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();

    return SKILL_CATEGORIES.map((cat) => {
      if (activeFilter !== 'All' && cat.filterKey !== activeFilter) {
        return null;
      }

      const matchedSkills = cat.skills.filter((skill) => {
        const matchesLevel = levelFilter === 'All Levels' || skill.level === levelFilter;
        if (!matchesLevel) return false;
        if (!q) return true;
        return (
          skill.name.toLowerCase().includes(q) ||
          skill.whereUsed.toLowerCase().includes(q) ||
          skill.whatBuilt.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q)
        );
      });

      if (matchedSkills.length === 0) return null;

      return { ...cat, visibleSkills: matchedSkills };
    }).filter(Boolean);
  }, [query, activeFilter, levelFilter]);

  const activeSelection = useMemo(() => {
    if (filteredCategories.length === 0) return null;

    if (selected) {
      const matchedCategory = filteredCategories.find((cat) => cat.id === selected.category.id);
      const matchedSkill = matchedCategory?.visibleSkills.find(
        (s) => s.name === selected.skill.name
      );
      if (matchedCategory && matchedSkill) {
        return { category: matchedCategory, skill: matchedSkill };
      }
    }

    const firstCategory = filteredCategories[0];
    return { category: firstCategory, skill: firstCategory.visibleSkills[0] };
  }, [filteredCategories, selected]);

  const totalMatchedSkills = filteredCategories.reduce(
    (sum, cat) => sum + cat.visibleSkills.length,
    0
  );

  const resetAll = () => {
    setQuery('');
    setActiveFilter('All');
    setLevelFilter('All Levels');
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div ref={ref} className="skills-head">
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>
            Technical Skills Explorer
          </span>
          <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>
            Full Stack MERN &amp; Engineering Stack
          </h2>
          <p className={`skills-intro reveal ${visible ? 'visible' : ''}`}>
            Organized around real production usage across Deerak Solutions, Osiz Technologies,
            and shipped projects. Click any technology below to inspect where it was used and
            the projects built with it.
          </p>
        </div>

        {/* ── Search, Category Filters & Proficiency Filters ── */}
        <div className="skills-toolbar">
          <div className="skills-toolbar__top">
            <div className="skills-search">
              <SearchIcon size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search React, Node.js, MongoDB, JWT, Angular, Docker, AWS, SonarQube..."
                aria-label="Search technologies and skills"
              />
              {query && (
                <button
                  type="button"
                  className="skills-search__clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="skills-level-tabs" role="group" aria-label="Proficiency filter">
              {LEVEL_OPTIONS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`skills-level-btn ${levelFilter === lvl ? 'is-active' : ''}`}
                  onClick={() => setLevelFilter(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="skills-toolbar__bottom">
            <div className="skills-filters" role="group" aria-label="Category filters">
              {SKILL_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`skills-filter-btn ${activeFilter === filter ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <span className="skills-count">
              Showing <strong>{totalMatchedSkills}</strong> technologies across{' '}
              <strong>{filteredCategories.length}</strong>{' '}
              {filteredCategories.length === 1 ? 'category' : 'categories'}
            </span>
          </div>
        </div>

        {/* ── Interactive Skill Detail Inspector ── */}
        {selected && (
        {activeSelection && (
          <aside className="skill-inspector" aria-live="polite" aria-label="Selected skill details">
            <div className="skill-inspector__head">
              <div className="skill-inspector__title-group">
                <span className="skill-inspector__cat">
                  {selected.category.number} · {selected.category.title}
                  {activeSelection.category.number} · {activeSelection.category.title}
                </span>
                <h3 className="skill-inspector__name">{selected.skill.name}</h3>
                <h3 className="skill-inspector__name">{activeSelection.skill.name}</h3>
              </div>

              <span
                className={`skill-badge ${
                  selected.skill.level === 'Core'
                  activeSelection.skill.level === 'Core'
                    ? 'skill-badge--core'
                    : 'skill-badge--working'
                }`}
              >
                {selected.skill.level}
                {activeSelection.skill.level}
              </span>
            </div>

            <div className="skill-inspector__grid">
              <div className="skill-inspector__block">
                <span className="skill-inspector__label">Where Used</span>
                <p className="skill-inspector__val">{selected.skill.whereUsed}</p>
                <p className="skill-inspector__val">{activeSelection.skill.whereUsed}</p>
              </div>

              <div className="skill-inspector__block skill-inspector__block--wide">
                <span className="skill-inspector__label">What I Built &amp; Practical Usage</span>
                <p className="skill-inspector__val">{selected.skill.whatBuilt}</p>
                <p className="skill-inspector__val">{activeSelection.skill.whatBuilt}</p>
              </div>

              <div className="skill-inspector__block">
                <span className="skill-inspector__label">Related Projects</span>
                {selected.skill.projects.length > 0 ? (
                {activeSelection.skill.projects.length > 0 ? (
                  <div className="skill-inspector__projects">
                    {selected.skill.projects.map((proj) => {
                    {activeSelection.skill.projects.map((proj) => {
                      const customRoute = PROJECT_ROUTES[proj];
                      return (
                        <Link
                          key={proj}
                          to={customRoute ? customRoute.to : '/projects'}
                          state={customRoute ? customRoute.state : { highlightProject: proj }}
                          className="skill-inspector__proj-link"
                        >
                          {proj} →
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <p className="skill-inspector__muted">
                    Applied in internal engineering &amp; deployment workflows
                  </p>
                )}
              </div>
            </div>
          </aside>
        )}

        {/* ── 6 Structured Category Cards ── */}
        {filteredCategories.length > 0 ? (
          <div className="skills-grid">
            {filteredCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || CodeIcon;
              return (
                <article
                  key={cat.id}
                  className={`skill-cat-card skill-cat-card--${cat.accent}`}
                >
                  <header className="skill-cat-card__header">
                    <div className="skill-cat-card__title-row">
                      <span className="skill-cat-card__num">{cat.number}</span>
                      <span className="skill-cat-card__icon">
                        <Icon size={18} />
                      </span>
                      <h3 className="skill-cat-card__title">{cat.title}</h3>
                    </div>

                    <span
                      className={`skill-badge ${
                        cat.level === 'Core' ? 'skill-badge--core' : 'skill-badge--working'
                      }`}
                    >
                      {cat.level}
                    </span>
                  </header>

                  <p className="skill-cat-card__summary">{cat.summary}</p>

                  <div className="skill-cat-card__pills">
                    {cat.visibleSkills.map((skill) => {
                      const isSelected =
                        selected?.skill.name === skill.name &&
                        selected?.category.id === cat.id;
                        activeSelection?.skill.name === skill.name &&
                        activeSelection?.category.id === cat.id;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelected({ category: cat, skill })}
                          className={`skill-pill ${
                            skill.level === 'Core'
                              ? 'skill-pill--core'
                              : 'skill-pill--working'
                          } ${isSelected ? 'skill-pill--selected' : ''}`}
                          title={`${skill.name} (${skill.level}) — Click to inspect`}
                        >
                          <span className="skill-pill__dot" aria-hidden="true" />
                          <span>{skill.name}</span>
                          <span className="skill-pill__lvl">
                            {skill.level === 'Core' ? 'Core' : 'Working'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="skills-empty">
            <p>
              No technologies matched &ldquo;{query}&rdquo; with current filters.
            </p>
            <button type="button" className="btn btn-outline" onClick={resetAll}>
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
