import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '📱',
      title: 'Social Media Management',
      description: 'Complete social media strategy, content creation, and community management across all platforms.'
    },
    {
      icon: '💻',
      title: 'Web Design & Development',
      description: 'Modern, responsive websites that convert visitors into customers with seamless user experience.'
    },
    {
      icon: '🎨',
      title: 'Branding & Graphic Design',
      description: 'Create memorable brand identities with professional logos, business cards, and marketing materials.'
    },
    {
      icon: '📈',
      title: 'Digital Advertising',
      description: 'Targeted ad campaigns on Google, Facebook, and Instagram to maximize your ROI and reach.'
    }
  ];

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className="section-title">Our Services</h2>
        <div className="services-grid" role="list">
          {services.map((service, index) => (
            <article key={index} className="service-card" role="listitem">
              <div className="service-icon" aria-hidden="true">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

