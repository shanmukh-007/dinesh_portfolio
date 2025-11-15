import React from 'react';
import './App.css';
import Home from './components/Home';
import Services from './components/Services';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Dinesh</h1>
          <ul className="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#certificates">Certificates</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>
      
      <Home />
      <Services />
      <Skills />
      <Certificates />
      <Projects />
      <Contact />
      
      <footer className="footer">
        <p>&copy; 2025 Dinesh. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
