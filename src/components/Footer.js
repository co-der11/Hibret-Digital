import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p>© 2025 Hibret Digital — United in Digital Growth.</p>
          </div>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Facebook">
              <span>📘</span>
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <span>📷</span>
            </a>
            <a href="#" className="social-link" aria-label="LinkedIn">
              <span>💼</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


