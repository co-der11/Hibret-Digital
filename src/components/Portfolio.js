import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const portfolioItems = [
    {
      title: 'Restaurant Branding',
      description: 'Complete brand identity for a local restaurant chain'
    },
    {
      title: 'E-commerce Website',
      description: 'Modern online store with seamless shopping experience'
    },
    {
      title: 'Social Media Campaign',
      description: 'Viral campaign that increased engagement by 300%'
    },
    {
      title: 'Mobile App Design',
      description: 'User-friendly mobile application for fintech startup'
    },
    {
      title: 'Corporate Website',
      description: 'Professional website for manufacturing company'
    },
    {
      title: 'Digital Marketing',
      description: 'Comprehensive digital strategy for healthcare provider'
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">Our Portfolio</h2>
        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <div key={index} className="portfolio-item">
              <div className="portfolio-image">
                <div className="image-placeholder">
                  <span className="placeholder-text">Project {index + 1}</span>
                </div>
                <div className="portfolio-overlay">
                  <h3 className="portfolio-title">{item.title}</h3>
                  <p className="portfolio-description">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;


