import React, { useState, useRef, useEffect } from 'react';

const contactInfo = [
  {
    label: 'Email',
    value: 'mubassir@example.com',
    icon: '✉',
    color: '#d66113',
    href: 'mailto:mubassir@example.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/hadikzaman',
    icon: '⌥',
    color: '#d8dce4',
    href: 'https://github.com/hadikzaman',
  },
  {
    label: 'University',
    value: 'North South University',
    icon: '◉',
    color: '#d0d0db',
    href: null,
  },
   {
    label: 'Contact Number',
    value: '+880 1533 461 586',
    icon: '📞',
    color: '#168b12',
    href: null,
    
  },
];

export default function Contact({ darkMode }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 60);
  }, []);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    background: darkMode ? '#0f0f1a' : '#f9f8ff',
    border: `1.5px solid ${
      focused === field
        ? '#7c3aed'
        : darkMode ? '#2d2d4a' : '#e8e4f8'
    }`,
    color: darkMode ? '#f0eeff' : '#1a1232',
    fontSize: '14.5px',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: '400',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    boxShadow: focused === field ? '0 0 0 3px #7c3aed22' : 'none',
    boxSizing: 'border-box',
  });

  return (
    <div style={styles.page(darkMode)}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500&display=swap');
        ::placeholder { color: ${darkMode ? '#4d4570' : '#b8b0d8'}; }
        textarea { resize: vertical; min-height: 120px; }
      `}</style>

      <div style={styles.head}>
        <span style={styles.eyebrow}>Contact</span>
        <h2 style={styles.title(darkMode)}>Get In Touch</h2>
        <p style={styles.sub(darkMode)}>I'd love to hear from you. Reach out anytime.</p>
      </div>

      <div ref={wrapRef} style={styles.layout}>
        {/* Info column */}
        <div style={styles.infoCol}>
          {contactInfo.map((c) => (
            <div key={c.label} style={styles.infoCard(darkMode, c.color)}>
              <div style={styles.infoIcon(darkMode, c.color)}>
                <span style={{ fontSize: '18px' }}>{c.icon}</span>
              </div>
              <div>
                <p style={styles.infoLabel(darkMode)}>{c.label}</p>
                {c.href ? (
                  <a href={c.href} style={styles.infoValue(darkMode, c.color)}>{c.value}</a>
                ) : (
                  <p style={styles.infoValue(darkMode, c.color)}>{c.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Form column */}
        <div style={styles.formCol(darkMode)}>
          {submitted ? (
            <div style={styles.successBox}>
              <div style={styles.successIcon}>✓</div>
              <h3 style={styles.successTitle(darkMode)}>Message Sent!</h3>
              <p style={styles.successText(darkMode)}>Thanks for reaching out. I'll get back to you soon.</p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                style={styles.resetBtn}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label(darkMode)}>Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  placeholder="Mubassir"
                  required
                  style={inputStyle('name')}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label(darkMode)}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  placeholder="you@example.com"
                  required
                  style={inputStyle('email')}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label(darkMode)}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  placeholder="What's on your mind?"
                  required
                  style={inputStyle('message')}
                />
              </div>
              <button type="submit" disabled={loading} style={styles.submitBtn(loading)}>
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={styles.spinner} /> Sending…
                  </span>
                ) : (
                  'Send Message →'
                )}
              </button>
            </form>
          )}
        </div>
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
  layout: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '28px',
    alignItems: 'start',
  },
  infoCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  infoCard: (dark, color) => ({
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    padding: '1.25rem',
    borderRadius: '16px',
    background: dark ? '#1a1a2e' : '#fff',
    border: `1px solid ${dark ? '#2d2d4a' : '#e8e4f8'}`,
    borderLeft: `3px solid ${color}`,
  }),
  infoIcon: (dark, color) => ({
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    flexShrink: 0,
    background: dark ? `${color}22` : `${color}15`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: color,
  }),
  infoLabel: (dark) => ({
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: dark ? '#7c6fa8' : '#9f90c8',
    margin: '0 0 3px',
  }),
  infoValue: (dark, color) => ({
    fontSize: '14px',
    fontWeight: '500',
    color: color,
    margin: 0,
    textDecoration: 'none',
    display: 'block',
  }),
  formCol: (dark) => ({
    borderRadius: '20px',
    padding: '2rem',
    background: dark ? '#1a1a2e' : '#fff',
    border: `1px solid ${dark ? '#2d2d4a' : '#e8e4f8'}`,
  }),
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '7px' },
  label: (dark) => ({
    fontSize: '12.5px',
    fontWeight: '600',
    letterSpacing: '0.06em',
    color: dark ? '#9f90c8' : '#6b5fa8',
    textTransform: 'uppercase',
  }),
  submitBtn: (loading) => ({
    width: '100%',
    padding: '13px',
    borderRadius: '12px',
    background: loading ? '#5b21b6' : '#7c3aed',
    color: '#fff',
    fontWeight: '700',
    fontSize: '14px',
    border: 'none',
    cursor: loading ? 'not-allowed' : 'pointer',
    fontFamily: "'Syne', sans-serif",
    letterSpacing: '0.04em',
    transition: 'background 0.2s ease, transform 0.15s ease',
    transform: loading ? 'scale(0.98)' : 'scale(1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),
  spinner: {
    display: 'inline-block',
    width: '14px',
    height: '14px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTop: '2px solid #fff',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  successBox: {
    textAlign: 'center',
    padding: '2rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  successIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
    color: '#fff',
    fontSize: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
  },
  successTitle: (dark) => ({
    fontFamily: "'Syne', sans-serif",
    fontSize: '22px',
    fontWeight: '800',
    color: dark ? '#f0eeff' : '#1a1232',
    margin: 0,
  }),
  successText: (dark) => ({
    fontSize: '14px',
    color: dark ? '#9f90c8' : '#6b5fa8',
    fontWeight: '300',
    margin: 0,
  }),
  resetBtn: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#7c3aed',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    textDecoration: 'underline',
    fontFamily: "'DM Sans', sans-serif",
  },
};