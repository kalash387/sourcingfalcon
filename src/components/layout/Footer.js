import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Footer.css';

// Temporary logo placeholder (white version for dark footer)
const tempLogo = (
  <div className="logo-container">
    <div className="logo-circle">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" strokeWidth="2" className="logo-svg">
        <path d="M13 16.24h9c0-1.7-.85-2.77-2-3.4.5-1.78-.48-3.43-2-3.62.15-1.7-.7-3.08-2-3.32v.1c-1-.63-2.16-.96-3.35-.96-1.1 0-2.17.25-3.1.71" />
        <path d="M13 19.33l-3 1.33v-7.66l3-1.33v7.66z" />
        <path d="M13 13.11l-3-1.33 3-1.33 3 1.33-3 1.33z" />
        <path d="M9.67 8.33L13 9.67v-7.66l-3-1.33v7.66zM9.45 8.45L6 6.67v7.66l3 1.33v-7.66" />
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
              Your global partner for product sourcing and manufacturing, delivering speed, 
              precision, and strength to your supply chain.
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
          <p className="copyright-text">&copy; 2025 SourcingFalcon. All rights reserved.</p>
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