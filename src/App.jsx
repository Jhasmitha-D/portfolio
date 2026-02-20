// src/App.jsx
import React from 'react';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './components/Contact.jsx';
import Skills from './components/Skills.jsx';


function App() {
  // Function to handle smooth scrolling
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white scroll-smooth">
      {/* Navbar with Jump Links */}
      <nav className="fixed top-0 w-full p-6 flex justify-center gap-6 md:gap-8 bg-gray-900/90 backdrop-blur-md z-50 border-b border-white/5">
        <button onClick={() => scrollToSection('home')} className="hover:text-blue-400 cursor-pointer">Home</button>
        <button onClick={() => scrollToSection('skills')} className="hover:text-blue-400 cursor-pointer">Skills</button>
        <button onClick={() => scrollToSection('projects')} className="hover:text-blue-400 cursor-pointer">Projects</button>
        <button onClick={() => scrollToSection('contact')} className="hover:text-blue-400 cursor-pointer">Contact</button>
      </nav>

      {/* Sections with matching IDs */}
      <div id="home">
        <Home />
      </div>
      <section id="skills" className="py-20 bg-gray-900">
        <Skills />
      </section>
      <div id="projects" className="py-20 border-t border-white/5">
        <Projects />
      </div>

      <div id="contact" className="py-20 border-t border-white/5">
        <Contact />
      </div>
    </div>
  );
}

export default App;