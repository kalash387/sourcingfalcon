import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Footer.css';

// Custom falcon logo SVG (white version for dark footer)
const tempLogo = (
  <div className="logo-container">
    <div className="logo-circle">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.5" className="logo-svg">
        {/* Gear (representing machining) */}
        <circle cx="12" cy="12" r="8" fill="none" stroke="#FFFFFF" strokeWidth="0.75" />
        <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        <path d="M12 4 L12 6" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M12 18 L12 20" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M4 12 L6 12" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M18 12 L20 12" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M6.34 6.34 L7.76 7.76" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M16.24 16.24 L17.66 17.66" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M6.34 17.66 L7.76 16.24" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M16.24 7.76 L17.66 6.34" stroke="#FFFFFF" strokeWidth="1.5" />
        
        {/* Falcon silhouette */}
        <path d="M9 9 C9 9 10 8 12 8 C14 8 15 9 15 9" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
        <path d="M8 10 C8 10 10 13 12 13 C14 13 16 10 16 10" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
        <path d="M12 13 L12 15" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M10 15 L14 15" stroke="#FFFFFF" strokeWidth="1.2" />
      </svg>
    </div>
    <span className="logo-text">SourcingFalcon</span>
  </div>
);

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send the email to a server
    console.log('Newsletter signup:', email);
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };

  return (
    <footer className="footer">
      {/* SVG Definition for wave path */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="wave-path">
            <path d="M0,0 C50,40 150,0 200,20 C250,40 300,10 350,30 C400,50 450,20 500,15 C550,10 600,30 650,25 C700,20 750,40 800,30 C850,20 900,10 950,20 C1000,30 1050,5 1100,15 C1150,25 1200,10 1250,20 C1300,30 1350,5 1400,15 C1450,25 1500,5 1550,10 C1600,15 1650,30 1700,20 C1750,10 1800,30 1850,25 C1900,20 1950,5 2000,15 L2000,40 L0,40 Z" />
          </clipPath>
        </defs>
      </svg>
      
      <div className="container">
        <div className="footer-grid">
          {/* Logo and About */}
          <div className="footer-col">
            <Link to="/" className="footer-logo">
              {tempLogo}
            </Link>
            <p className="footer-about-text">
              Your trusted sourcing partner for machining parts, connecting buyers with verified suppliers
              in India, Vietnam, and the Philippines to simplify sourcing and amplify savings.
            </p>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedinIn size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="#about" className="footer-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="#services" className="footer-link">
                  Services
                </Link>
              </li>
              <li>
                <Link to="#why-choose-us" className="footer-link">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="#schedule-meeting" className="footer-link">
                  Schedule a Meeting
                </Link>
              </li>
              <li>
                <Link to="#contact" className="footer-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div className="footer-col">
            <h3 className="footer-heading">Stay Updated</h3>
            <p className="newsletter-text">
              Subscribe to our newsletter for the latest industry insights and company news.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Your email address" 
                className="newsletter-input"
              />
              <button 
                type="submit" 
                className="newsletter-button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        {/* Divider */}
        <div className="footer-divider"></div>
        
        {/* Copyright and Legal */}
        <div className="footer-bottom">
          <p className="copyright-text">&copy; 2024 SourcingFalcon. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy-policy" className="legal-link">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="legal-link">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 