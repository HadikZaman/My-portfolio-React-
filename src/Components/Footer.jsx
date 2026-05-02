import React from 'react';

export default function Footer({ darkMode }) {
  return (
    <footer className={`text-center p-2 ${darkMode ? 'bg-dark text-white' : 'bg-light text-dark'}`}>
      <div className="container">
        <p className="mb-0">© 2026 Md. Mubassir Ibn Zaman | Student at North South University</p>
        <small className="text-muted">Built with React & Bootstrap</small>
      </div>
    </footer>
  );
}