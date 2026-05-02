import React, { useEffect, useRef } from 'react';

export default function About({ darkMode }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(32px)';
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, []);

  const stats = [
    { label: 'University', value: 'NSU' },
    { label: 'Major', value: 'ECE' },
    { label: 'Status', value: 'Active' },
  ];

  return (
    <div style={styles.page(darkMode)}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        .about-stat-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .about-stat-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.12) !important; }
        .about-tag { transition: background 0.2s; }
        .about-tag:hover { filter: brightness(1.08); }
      `}</style>

      <div ref={cardRef} style={styles.wrapper}>
        {/* Accent stripe */}
        <div style={styles.stripe(darkMode)} />

        <div style={styles.inner}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.avatarRing(darkMode)}>
              <div style={styles.avatar(darkMode)}>MZ</div>
            </div>
            <div>
              <p style={styles.eyebrow(darkMode)}>About Me</p>
              <h1 style={styles.name(darkMode)}>Md. Mubassir<br />Ibn Zaman</h1>
            </div>
          </div>

          {/* Stats row */}
          <div style={styles.statsRow}>
            {stats.map((s) => (
              <div key={s.label} className="about-stat-card" style={styles.statCard(darkMode)}>
                <span style={styles.statLabel(darkMode)}>{s.label}</span>
                <span style={styles.statValue(darkMode)}>{s.value}</span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={styles.divider(darkMode)} />

          {/* Body */}
          <div style={styles.body}>
            <p style={styles.para(darkMode)}>
              I'm a student at <strong style={styles.highlight(darkMode)}>North South University</strong> pursuing
              Electrical and Computer Engineering — a discipline where hardware intuition meets software craft.
            </p>
            <p style={styles.para(darkMode)}>
              My fascination lies in how modern systems solve real-world problems at scale. Through my studies I've
              built hands-on proficiency in <strong style={styles.highlight(darkMode)}>programming</strong>,{' '}
              <strong style={styles.highlight(darkMode)}>digital systems</strong>, and emerging computer technologies.
            </p>
            <p style={styles.para(darkMode)}>
              I believe the best engineers are relentlessly curious. My goal is to work at the intersection of
              hardware and software — building things that actually matter.
            </p>
          </div>

          {/* Tags */}
          <div style={styles.tags}>
            {['Engineering', 'Software Dev', 'Digital Systems', 'Problem Solving', 'Continuous Learning'].map((t) => (
              <span key={t} className="about-tag" style={styles.tag(darkMode)}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: (dark) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem 1.5rem',
    fontFamily: "'DM Sans', sans-serif",
    background: dark ? '#0f0f11' : '#f4f2ee',
  }),
  wrapper: {
    width: '100%',
    maxWidth: '720px',
    position: 'relative',
    borderRadius: '24px',
    overflow: 'hidden',
  },
  stripe: (dark) => ({
    height: '6px',
    background: 'linear-gradient(90deg, #7c3aed, #2563eb, #06b6d4)',
  }),
  inner: {
    padding: '2.5rem',
    background: 'transparent',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  avatarRing: (dark) => ({
    padding: '3px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
    flexShrink: 0,
  }),
  avatar: (dark) => ({
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: dark ? '#1a1a2e' : '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22px',
    fontWeight: '700',
    fontFamily: "'Syne', sans-serif",
    color: '#7c3aed',
  }),
  eyebrow: (dark) => ({
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '11px',
    fontWeight: '500',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: dark ? '#7c3aed' : '#7c3aed',
    margin: '0 0 4px',
  }),
  name: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '2rem',
    fontWeight: '800',
    lineHeight: 1.1,
    margin: 0,
    color: dark ? '#f0eeff' : '#1a1232',
  }),
  statsRow: {
    display: 'flex',
    gap: '12px',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  statCard: (dark) => ({
    flex: '1 1 120px',
    borderRadius: '14px',
    padding: '1rem 1.25rem',
    background: dark ? '#1a1a2e' : '#fff',
    border: `1px solid ${dark ? '#2d2d4a' : '#e8e4f8'}`,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    cursor: 'default',
  }),
  statLabel: (dark) => ({
    fontSize: '11px',
    fontWeight: '500',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: dark ? '#9f90c8' : '#9f90c8',
  }),
  statValue: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '18px',
    fontWeight: '700',
    color: dark ? '#f0eeff' : '#1a1232',
  }),
  divider: (dark) => ({
    height: '1px',
    background: dark ? '#2d2d4a' : '#e8e4f8',
    margin: '0 0 1.75rem',
  }),
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '1.75rem',
  },
  para: (dark) => ({
    fontSize: '15.5px',
    lineHeight: 1.75,
    color: dark ? '#b0a8cc' : '#4a4568',
    margin: 0,
    fontWeight: '300',
  }),
  highlight: (dark) => ({
    fontWeight: '500',
    color: dark ? '#c4b5fd' : '#6d28d9',
    fontStyle: 'normal',
  }),
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  tag: (dark) => ({
    fontSize: '12px',
    fontWeight: '500',
    padding: '5px 14px',
    borderRadius: '999px',
    background: dark ? '#2d2d4a' : '#ede9fe',
    color: dark ? '#c4b5fd' : '#5b21b6',
    border: `1px solid ${dark ? '#3d3d6a' : '#ddd6fe'}`,
    cursor: 'default',
    fontFamily: "'DM Sans', sans-serif",
  }),
};