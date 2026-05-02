import React, { useState } from 'react';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Projects from './Pages/Projects';
import Skills from './Pages/Skills';
import Gallery from './Pages/Gallery';
import Contact from './Pages/Contact';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Background style to match the page themes
  const appStyle = {
    backgroundColor: darkMode ? '#0f0f11' : '#f4f2ee',
    minHeight: '100vh',
    transition: 'background-color 0.3s ease'
  };

  const renderPage = () => {
    switch (activeSection) {
      case 'Home': return <Home darkMode={darkMode} setActiveSection={setActiveSection} />;
      case 'Projects': return <Projects darkMode={darkMode} />;
      case 'Skills': return <Skills darkMode={darkMode} />;
      case 'Gallery': return <Gallery darkMode={darkMode} />;
      case 'Contact': return <Contact darkMode={darkMode} />;
      // Mapping the 'About' logic if you decide to add it to the Navbar links
      case 'About': return <About darkMode={darkMode} />;
      default: return <Home darkMode={darkMode} />;
    }
  };

  return (
    <div style={appStyle}>
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      <main>
        {renderPage()}
      </main>
      <Footer darkMode={darkMode} />
    </div>
  );
}