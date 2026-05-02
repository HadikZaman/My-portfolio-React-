import React, { useEffect, useRef, useState } from 'react';

const galleryItems = [
  {
    name: 'Susasthopath UI',
    img: 'Sussasthopath.png',
    desc: 'Fitness guiding platform for health management',
    tag: 'Health Tech',
    color: '#7c3aed',
  },
  {
    name: 'EBMS Dashboard',
    img: 'EBMS.jpg',
    desc: 'Electricity billing management system overview',
    tag: 'Automation',
    color: '#2563eb',
  },
];

function GalleryCard({ item, darkMode, index }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'scale(0.95) translateY(20px)';
    setTimeout(() => {
      el.style.transition = `opacity 0.65s ease ${index * 180}ms, transform 0.65s ease ${index * 180}ms`;
      el.style.opacity = '1';
      el.style.transform = 'scale(1) translateY(0)';
    }, 80);
  }, [index]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={styles.card(darkMode, hovered, item.color)}
    >
      {/* Image container */}
      <div style={styles.imgWrap}>
        <img
          src={`/src/assets/${item.img}`}
          alt={item.name}
          style={styles.img(hovered)}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/600x380?text=${encodeURIComponent(item.name)}`;
          }}
        />
        {/* Overlay */}
        <div style={styles.overlay(hovered)}>
          <span style={styles.overlayTag(item.color)}>{item.tag}</span>
        </div>
      </div>

      {/* Card body */}
      <div style={styles.body}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={styles.name(darkMode)}>{item.name}</h3>
          <div style={styles.dot(item.color)} />
        </div>
        <p style={styles.desc(darkMode)}>{item.desc}</p>
      </div>
    </div>
  );
}

export default function Gallery({ darkMode }) {
  const headRef = useRef(null);

  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(-16px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 50);
  }, []);

  return (
    <div style={styles.page(darkMode)}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500&display=swap');
      `}</style>

      <div ref={headRef} style={styles.head}>
        <span style={styles.eyebrow}>Gallery</span>
        <h2 style={styles.title(darkMode)}>Project Visuals</h2>
        <p style={styles.sub(darkMode)}>Screenshots and previews from my builds.</p>
      </div>

      <div style={styles.grid}>
        {galleryItems.map((item, i) => (
          <GalleryCard key={i} item={item} darkMode={darkMode} index={i} />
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
  eyebrow: {
    display: 'block',
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#7c3aed',
    marginBottom: '8px',
  },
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
    gap: '28px',
  },
  card: (dark, hovered, color) => ({
    borderRadius: '20px',
    overflow: 'hidden',
    background: dark ? '#1a1a2e' : '#fff',
    border: `1px solid ${hovered ? color + '55' : dark ? '#2d2d4a' : '#e8e4f8'}`,
    transition: 'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
    boxShadow: hovered
      ? `0 24px 48px rgba(0,0,0,0.16), 0 0 0 1px ${color}22`
      : '0 2px 8px rgba(0,0,0,0.04)',
    cursor: 'default',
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
  overlay: (hovered) => ({
    position: 'absolute',
    inset: 0,
    background: `rgba(10,6,30,${hovered ? 0.4 : 0.1})`,
    display: 'flex',
    alignItems: 'flex-end',
    padding: '16px',
    transition: 'background 0.3s ease',
  }),
  overlayTag: (color) => ({
    fontSize: '11px',
    fontWeight: '700',
    padding: '4px 12px',
    borderRadius: '999px',
    background: color,
    color: '#fff',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  }),
  body: { padding: '1.25rem 1.5rem 1.5rem' },
  name: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '16px',
    fontWeight: '700',
    color: dark ? '#f0eeff' : '#1a1232',
    margin: '0 0 6px',
  }),
  desc: (dark) => ({
    fontSize: '13.5px',
    color: dark ? '#9f90c8' : '#6b5fa8',
    fontWeight: '300',
    margin: 0,
  }),
  dot: (color) => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: color,
    flexShrink: 0,
    marginTop: '5px',
  }),
};