import React, { useEffect, useRef } from 'react';
import ProjectCard from '../components/ProjectCard';

const projectList = [
  {
    id: 1,
    title: 'Susasthopath',
    description: 'A comprehensive health management system designed to store and manage patient data digitally — enabling faster, paperless healthcare workflows.',
    link: 'https://github.com/hadikzaman/susasthopath',
    tags: ['Java', 'Medical Tech', 'Database'],
    year: '2024',
    status: 'Completed',
    color: '#7c3aed',
  },
  {
    id: 2,
    title: 'EBMS',
    description: 'Electricity Bill Management System with automated billing logic, customer records management, and usage analytics.',
    link: 'https://github.com/hadikzaman/ebms',
    tags: ['Python', 'Automation', 'UI'],
    year: '2024',
    status: 'Completed',
    color: '#2563eb',
  },
];

function ModernProjectCard({ project, darkMode, delay }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    const t = setTimeout(() => {
      el.style.transition = `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`;
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 60);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div ref={cardRef} className="proj-card" style={styles.card(darkMode, project.color)}>
      {/* Top bar */}
      <div style={styles.cardTop}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={styles.projectDot(project.color)} />
          <span style={styles.yearTag(darkMode)}>{project.year}</span>
        </div>
        <span style={styles.statusBadge(darkMode)}>{project.status}</span>
      </div>

      {/* Title */}
      <h3 style={styles.cardTitle(darkMode)}>{project.title}</h3>

      {/* Description */}
      <p style={styles.cardDesc(darkMode)}>{project.description}</p>

      {/* Tags */}
      <div style={styles.tags}>
        {project.tags.map((t) => (
          <span key={t} style={styles.tag(darkMode, project.color)}>{t}</span>
        ))}
      </div>

      {/* CTA */}
      <div style={styles.cardFooter}>
        <a href={project.link} target="_blank" rel="noreferrer" style={styles.cta(project.color)}>
          View on GitHub
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function ProjectsPage({ darkMode }) {
  return (
    <div style={styles.page(darkMode)}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500&display=swap');
        .proj-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .proj-card:hover { transform: translateY(-8px) !important; box-shadow: 0 24px 48px rgba(0,0,0,0.14) !important; }
        .proj-card:hover a { opacity: 1 !important; }
      `}</style>

      <div style={styles.head}>
        <span style={styles.eyebrow(darkMode)}>Portfolio</span>
        <h2 style={styles.title(darkMode)}>My Projects</h2>
        <p style={styles.sub(darkMode)}>Things I've built that solve real problems.</p>
      </div>

      <div style={styles.grid}>
        {projectList.map((proj, i) => (
          <ModernProjectCard key={proj.id} project={proj} darkMode={darkMode} delay={i * 150} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: (dark) => ({
    fontFamily: "'DM Sans', sans-serif",
    padding: '3rem 1.5rem',
    maxWidth: '1000px',
    margin: ' 0 auto',
  }),
  head: { textAlign: 'center', marginBottom: '2.5rem' },
  eyebrow: (dark) => ({
    display: 'block',
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#7c3aed',
    marginBottom: '8px',
  }),
  title: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '2.2rem',
    fontWeight: '800',
    color: dark ? '#f0eeff' : '#1a1232',
    margin: '0 0 8px',
  }),
  sub: (dark) => ({
    fontSize: '15px',
    color: dark ? '#9f90c8' : '#6b5fa8',
    fontWeight: '300',
    margin: 0,
  }),
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
  },
  card: (dark, color) => ({
    borderRadius: '20px',
    padding: '1.75rem',
    background: dark ? '#1a1a2e' : '#fff',
    border: `1px solid ${dark ? '#2d2d4a' : '#e8e4f8'}`,
    borderTop: `3px solid ${color}`,
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
  }),
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  projectDot: (color) => ({
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: color,
    boxShadow: `0 0 0 3px ${color}33`,
  }),
  yearTag: (dark) => ({
    fontSize: '12px',
    fontWeight: '500',
    color: dark ? '#9f90c8' : '#9f90c8',
    fontFamily: 'monospace',
  }),
  statusBadge: (dark) => ({
    fontSize: '11px',
    fontWeight: '600',
    padding: '3px 10px',
    borderRadius: '999px',
    background: dark ? '#052e16' : '#dcfce7',
    color: dark ? '#86efac' : '#15803d',
    border: `1px solid ${dark ? '#14532d' : '#bbf7d0'}`,
  }),
  cardTitle: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '1.4rem',
    fontWeight: '800',
    color: dark ? '#f0eeff' : '#1a1232',
    margin: '0 0 10px',
  }),
  cardDesc: (dark) => ({
    fontSize: '14.5px',
    lineHeight: 1.75,
    color: dark ? '#b0a8cc' : '#4a4568',
    fontWeight: '300',
    margin: '0 0 16px',
    flexGrow: 1,
  }),
  tags: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' },
  tag: (dark, color) => ({
    fontSize: '11px',
    fontWeight: '600',
    padding: '4px 12px',
    borderRadius: '999px',
    background: dark ? '#0f0f1a' : '#f5f3ff',
    color: dark ? '#c4b5fd' : '#5b21b6',
    border: `1px solid ${dark ? '#3d3d6a' : '#ddd6fe'}`,
    letterSpacing: '0.04em',
  }),
  cardFooter: {
    borderTop: '1px solid #e8e4f822',
    paddingTop: '16px',
    marginTop: 'auto',
  },
  cta: (color) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: '600',
    color: color,
    textDecoration: 'none',
    fontFamily: "'Syne', sans-serif",
    letterSpacing: '0.02em',
    opacity: 0.85,
    transition: 'opacity 0.2s',
  }),
};