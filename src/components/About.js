import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Hibret Digital</h2>
        <p className="about-description">
          Hibret Digital (ሕብረት ዲጂታል) means Unity — and that's what we bring to your digital presence.
        </p>
        
        <div className="mission-vision-cards">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>To connect businesses and audiences through creativity, data, and technology.</p>
          </div>
          
          <div className="vision-card">
            <div className="card-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>A digitally united Ethiopia and Africa.</p>
          </div>
        </div>

        <div className="about-image">
          <div className="image-placeholder">
            <div className="placeholder-content">
              <h3>Digital Unity</h3>
              <p>Connecting brands with their audience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
