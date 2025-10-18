import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main id="home" className="hero" role="banner">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Empowering Brands Through Digital Unity
        </h1>
        <p className="hero-subtitle">
          We help you grow your online presence with creativity and data-driven marketing.
        </p>
        <div className="hero-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => scrollToSection('packages')}
            aria-label="View our social media management packages"
          >
            View Packages
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => scrollToSection('contact')}
            aria-label="Contact us for digital marketing services"
          >
            Contact Us
          </button>
        </div>
      </div>
    </main>
  );
};

export default Hero;

