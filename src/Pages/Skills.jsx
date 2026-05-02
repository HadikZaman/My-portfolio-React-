import React, { useEffect, useRef } from 'react';

const skillCategories = [
  {
    title: 'Programming',
    icon: '⟨/⟩',
    color: '#7c3aed',
    bg: '#ede9fe',
    darkBg: '#2d1f5e',
    skills: [
      { name: 'Java', level: 80 },
      { name: 'Python', level: 75 },
    ],
  },
  {
    title: 'Frontend',
    icon: '◈',
    color: '#2563eb',
    bg: '#dbeafe',
    darkBg: '#1e3a8a',
    skills: [
      { name: 'React', level: 70 },
      { name: 'Bootstrap', level: 85 },
      { name: 'JavaScript', level: 65 },
    ],
  },
  {
    title: 'Tools & Workflow',
    icon: '⚙',
    color: '#0891b2',
    bg: '#cffafe',
    darkBg: '#164e63',
    skills: [
      { name: 'Git', level: 75 },
      { name: 'VS Code', level: 90 },
      { name: 'Vite', level: 65 },
    ],
  },
];

function SkillBar({ name, level, color, darkMode, delay }) {
  const barRef = useRef(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    el.style.width = '0%';
    const t = setTimeout(() => {
      el.style.transition = `width 0.9s cubic-bezier(.22,1,.36,1) ${delay}ms`;
      el.style.width = `${level}%`;
    }, 100);
    return () => clearTimeout(t);
  }, [level, delay]);

  return (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', fontWeight: '500', color: darkMode ? '#d4c8f0' : '#3d3560' }}>{name}</span>
        <span style={{ fontSize: '12px', fontWeight: '600', color: color }}>{level}%</span>
      </div>
      <div style={{
        height: '6px',
        borderRadius: '999px',
        background: darkMode ? '#2d2d4a' : '#e8e4f8',
        overflow: 'hidden',
      }}>
        <div ref={barRef} style={{
          height: '100%',
          borderRadius: '999px',
          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
          width: '0%',
        }} />
      </div>
    </div>
  );
}

export default function Skill({ darkMode }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.skill-card');
    cards?.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      setTimeout(() => {
        card.style.transition = `opacity 0.6s ease ${i * 120}ms, transform 0.6s ease ${i * 120}ms`;
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 80);
    });
  }, []);

  return (
    <div style={styles.page(darkMode)}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500&display=swap');
        .skill-card { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: default; }
        .skill-card:hover { transform: translateY(-6px) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.13) !important; }
      `}</style>

      <div style={styles.head}>
        <span style={styles.eyebrow(darkMode)}>Expertise</span>
        <h2 style={styles.title(darkMode)}>Technical Skills</h2>
        <p style={styles.sub(darkMode)}>Technologies I work with and continuously improve.</p>
      </div>

      <div ref={containerRef} style={styles.grid}>
        {skillCategories.map((cat) => (
          <div key={cat.title} className="skill-card" style={styles.card(darkMode, cat.color)}>
            <div style={styles.cardHead}>
              <div style={styles.iconBox(darkMode, cat.color, cat.bg, cat.darkBg)}>
                <span style={{ fontSize: '16px', color: cat.color }}>{cat.icon}</span>
              </div>
              <h3 style={styles.catTitle(darkMode)}>{cat.title}</h3>
            </div>
            <div style={{ marginTop: '20px' }}>
              {cat.skills.map((sk, i) => (
                <SkillBar
                  key={sk.name}
                  name={sk.name}
                  level={sk.level}
                  color={cat.color}
                  darkMode={darkMode}
                  delay={i * 150}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: (dark) => ({
    fontFamily: "'DM Sans', sans-serif",
    padding: '3rem 1.5rem',
    maxWidth: '900px',
    margin: '0 auto',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
  },
  card: (dark, color) => ({
    borderRadius: '20px',
    padding: '1.75rem',
    background: dark ? '#1a1a2e' : '#fff',
    border: `1px solid ${dark ? '#2d2d4a' : '#e8e4f8'}`,
    borderTop: `3px solid ${color}`,
  }),
  cardHead: { display: 'flex', alignItems: 'center', gap: '14px' },
  iconBox: (dark, color, bg, darkBg) => ({
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    background: dark ? darkBg : bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }),
  catTitle: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '16px',
    fontWeight: '700',
    color: dark ? '#f0eeff' : '#1a1232',
    margin: 0,
  }),
};