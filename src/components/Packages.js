import React from 'react';
import './Packages.css';

const Packages = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const packages = [
    {
      name: 'Starter Package',
      price: '2,500',
      currency: 'ETB',
      period: '/month',
      features: [
        '3 platforms',
        '12 posts/month',
        'Caption writing',
        'Analytics report'
      ],
      popular: false
    },
    {
      name: 'Growth Package',
      price: '4,800',
      currency: 'ETB',
      period: '/month',
      features: [
        '4 platforms',
        '20 posts/month',
        'Ad management (1 campaign)',
        'Engagement report'
      ],
      popular: true
    },
    {
      name: 'Premium Package',
      price: '7,900',
      currency: 'ETB',
      period: '/month',
      features: [
        '5 platforms',
        '30 posts/month',
        '2 ad campaigns',
        'Video content (1 reel/week)',
        'Dedicated account manager'
      ],
      popular: false
    }
  ];

  return (
    <section id="packages" className="packages">
      <div className="container">
        <h2 className="section-title">Social Media Management Packages</h2>
        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <div key={index} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
              {pkg.popular && <div className="popular-badge">Most Popular</div>}
              <h3 className="package-name">{pkg.name}</h3>
              <div className="package-price">
                <span className="currency">{pkg.currency}</span>
                <span className="price">{pkg.price}</span>
                <span className="period">{pkg.period}</span>
              </div>
              <ul className="package-features">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
              <button 
                className="btn btn-primary package-btn"
                onClick={() => scrollToSection('contact')}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;


