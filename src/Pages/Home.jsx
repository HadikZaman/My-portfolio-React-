import React, { useEffect, useState } from 'react';
import profileImg from '../assets/Hadik.jpg';

export default function Home({ darkMode, setActiveSection }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ 
      ...styles.section, 
      opacity: visible ? 1 : 0, 
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.55s ease, transform 0.55s ease'
    }}>
      <div style={styles.heroWrap}>
        <div style={styles.heroGlow(darkMode)} />
        <div style={styles.avatarWrap}>
          <div style={styles.avatarRing}>
            <div style={styles.avatarInner(darkMode)}>
              <img 
                src={profileImg} 
                alt="Md. Mubassir Ibn Zaman" 
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover'
                }} 
              />
            </div>
          </div>
          <div style={styles.statusDot} />
        </div>
        <h1 style={styles.heroName(darkMode)}>Md. Mubassir Ibn Zaman</h1>
        <p style={styles.heroRole(darkMode)}>
          Electrical & Computer Engineering Student
          <span style={styles.heroBadge(darkMode)}>@ NSU</span>
        </p>
        <div style={styles.heroId(darkMode)}>ID: 2222761642</div>
        <p style={styles.heroDesc(darkMode)}>
          Passionate about how modern technology solves real-world problems. My focus lies in software
          development, digital systems, and innovative engineering.
        </p>
        <div style={styles.heroCta}>
          <button 
            onClick={() => setActiveSection('Projects')} 
            style={styles.ctaPrimary(darkMode)}
          >
            View My Work →
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  section: { maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem', fontFamily: "'DM Sans', sans-serif" },
  heroWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' },
  heroGlow: (dark) => ({
    position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
    width: '500px', height: '300px',
    background: dark ? 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)' : 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
    zIndex: 0, pointerEvents: 'none'
  }),
  imgWrap: {
    position: 'relative',
    paddingTop: '62%',
    overflow: 'hidden',
    background: '#e8e4f8',
  },
  img: (hovered) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
    transform: hovered ? 'scale(1.06)' : 'scale(1)',
  }),
  avatarWrap: { position: 'relative', marginBottom: '1.75rem', zIndex: 1 },
  avatarRing: { padding: '4px', borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4)' },
  avatarInner: (dark) => ({
    width: '120px', height: '120px', borderRadius: '50%', background: dark ? '#1a1a2e' : '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '34px', fontWeight: '800', color: '#7c3aed',
    overflow: 'hidden' // Added to ensure image stays within the circle
  }),
  statusDot: { position: 'absolute', bottom: '6px', right: '6px', width: '16px', height: '16px', borderRadius: '50%', background: '#22c55e', border: '3px solid #fff' },
  heroName: (dark) => ({ fontSize: '3rem', fontWeight: '800', color: dark ? '#f0eeff' : '#1a1232', margin: '0 0 0.5rem' }),
  heroRole: (dark) => ({ fontSize: '1.1rem', color: dark ? '#9f90c8' : '#6b5fa8', marginBottom: '1rem' }),
  heroBadge: (dark) => ({ fontSize: '12px', padding: '3px 10px', borderRadius: '999px', background: dark ? '#2d2d4a' : '#ede9fe', color: dark ? '#c4b5fd' : '#5b21b6', marginLeft: '8px' }),
  heroId: (dark) => ({ fontSize: '12px', color: '#7c3aed', background: dark ? '#1a1a2e' : '#f5f3ff', border: '1px solid #ddd6fe', padding: '4px 16px', borderRadius: '999px', marginBottom: '1.5rem' }),
  heroDesc: (dark) => ({ fontSize: '15.5px', lineHeight: 1.8, color: dark ? '#b0a8cc' : '#4a4568', maxWidth: '560px', margin: '0 0 2rem' }),
  heroCta: { display: 'flex', gap: '12px', justifyContent: 'center' },
  ctaPrimary: (dark) => ({ padding: '12px 28px', borderRadius: '12px', background: '#7c3aed', color: '#fff', fontWeight: '600', border: 'none', cursor: 'pointer' }),
};