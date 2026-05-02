import React from 'react';

export default function Navbar({ darkMode, toggleDarkMode, activeSection, setActiveSection }) {
  const navLinks = ['Home', 'Projects', 'Skills', 'Gallery', 'Contact'];

  return (
    <nav className={`navbar navbar-expand-lg sticky-top ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'} shadow-sm`}>
      <div className="container">
        <a className="navbar-brand fw-bold" href="#" onClick={() => setActiveSection('Home')}>Mubassir</a>
        
        <div className="d-flex align-items-center">
          <button className="btn btn-outline-secondary me-3 d-lg-none" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link}>
                <button 
                  className={`nav-link btn btn-link border-0 ${activeSection === link ? 'active fw-bold text-primary' : ''}`}
                  onClick={() => setActiveSection(link)}
                >
                  {link}
                </button>
              </li>
            ))}
            <li className="nav-item d-none d-lg-block ms-3">
              <button className="btn btn-sm btn-outline-secondary rounded-pill" onClick={toggleDarkMode}>
                {darkMode ? 'Light Mode ☀️' : 'Dark Mode 🌙'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}