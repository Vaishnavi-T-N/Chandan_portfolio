import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import { projectData, projectsList } from './data';

function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            <img src="/logo.jpeg" alt="Ram Architects Logo" className="logo-img" style={{ height: '45px', width: 'auto' }} />
          </div>
          <div className="nav-links">
            <a href="#work">Featured Projects</a>
            <a href="#philosophy">Design Philosophy</a>
            <a href="#process">The Studio</a>
            <a href="#contact">Inquiry</a>
          </div>
        </div>
      </nav>

      <main>
        <section id="hero" className="hero">
          <div className="hero-bg">
            <img src="/Ar chandan_/Mumbai/IMG_5944.JPG" alt="Building integrated with nature" />
          </div>
          <div className="hero-content">
            <h1>Spaces that Breathe.</h1>
          </div>
        </section>

        <section id="work" className="masonry-gallery">
          <div className="section-container">
            <h2>Featured Projects</h2>
            <div className="masonry-grid">
              {projectsList.map((project, idx) => (
                <Link to={`/project/${project.id}`} className="masonry-item" key={idx}>
                  <img src={`/${project.thumbnail}`} alt={project.title} />
                  <div className="card-overlay">
                    <h3>{project.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="philosophy" className="philosophy">
          <div className="section-container">
            <div className="quote-wrapper">
              <blockquote>
                "Sustainable design isn't a feature—it's the foundation. We create forms that respect their origins and environments."
              </blockquote>
            </div>
          </div>
        </section>

        <section id="process" className="process">
          <div className="section-container">
            <h2>The Studio</h2>
            <div className="process-scroll">
              <div className="process-item">
                <div className="icon-sketch"></div>
                <h4>Site Analysis</h4>
                <p>Understanding the micro-climate and native flora.</p>
              </div>
              <div className="process-item">
                <div className="icon-sketch"></div>
                <h4>Sustainable Sourcing</h4>
                <p>Curating local, natural materials with low impact.</p>
              </div>
              <div className="process-item">
                <div className="icon-sketch"></div>
                <h4>Structural Design</h4>
                <p>Blueprint drafting with environmental sync.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-content">
          <div className="footer-cta" id="contact-cta">
            <h2>Ready for your next project?</h2>
            <div id="contact-info" className="contact-info">
              <p>Email: chandanran2001@gmail.com</p>
              <p>Phone: +91 9986281295</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Ar. Chandan R. All Rights Reserved.</p>
            <button id="back-to-top" className="back-to-top" aria-label="Back to Top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

import Project from './Project';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:folderId" element={<Project />} />
      </Routes>
    </Router>
  );
}

export default App;
