import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectData } from './data';

function Project() {
  const { folderId } = useParams();
  const folder = folderId || "Mumbai";
  const images = projectData[folder] || projectData["Mumbai"];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, images.length - 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const title = folder.charAt(0).toUpperCase() + folder.slice(1) + " Project details";

  return (
    <>
      <nav className="navbar scrolled">
        <div className="nav-content">
          <div className="logo">
            <img src="/logo.jpeg" alt="Logo" className="logo-img" style={{ height: '45px', width: 'auto', borderRadius: '4px' }} />
          </div>
          <div className="nav-links">
            <Link to="/#work">Featured Projects</Link>
            <Link to="/#philosophy">Design Philosophy</Link>
            <Link to="/#process">The Studio</Link>
            <Link to="/#contact">Inquiry</Link>
          </div>
        </div>
      </nav>

      <main>
        <div className="slider-container">
          <Link to="/" className="back-link">&larr; Back to Portfolio</Link>
          <h2 id="project-title">{title}</h2>

          <div className="slider" id="image-slider">
            {images.map((src, idx) => (
              <img
                key={idx}
                src={`/${src}`}
                alt={`${folder} view ${idx}`}
                className={idx === currentIndex ? 'active' : ''}
              />
            ))}
          </div>

          <div className="slider-controls">
            <button
              className="slider-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              style={{ opacity: currentIndex === 0 ? 0.35 : 1, cursor: currentIndex === 0 ? 'not-allowed' : 'pointer' }}
            >Previous</button>
            <span>{currentIndex + 1} / {images.length}</span>
            <button
              className="slider-btn"
              onClick={handleNext}
              disabled={currentIndex === images.length - 1}
              style={{ opacity: currentIndex === images.length - 1 ? 0.35 : 1, cursor: currentIndex === images.length - 1 ? 'not-allowed' : 'pointer' }}
            >Next</button>
          </div>
        </div>
      </main>
    </>
  );
}

export default Project;
