import React from 'react';
import './Home.css';

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <p className="home-greeting">👋 Hello, I'm</p>
        <h1 className="home-title">Dinesh</h1>
        <p className="home-subtitle">Software Developer & Problem Solver</p>
        <p className="home-description">
          Crafting elegant solutions through code. Specialized in building exceptional digital experiences with modern technologies.
        </p>
        <div className="home-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Let's Talk</a>
        </div>
      </div>
    </section>
  );
}

export default Home;
