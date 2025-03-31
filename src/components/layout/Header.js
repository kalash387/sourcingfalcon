import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import './Header.css';

// Temporary logo placeholder
const tempLogo = (
  <div className="logo-container">
    <div className="logo-icon">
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

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : 'header-transparent'}`}>
      <div className="header-container">
        <Link to="/" className="header-logo-link">
          {tempLogo}
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/" className="nav-link">Home</Link>
          <a href="#about" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('about');}}>About Us</a>
          <a href="#services" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('services');}}>Services</a>
          <a href="#why-choose-us" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('why-choose-us');}}>Why Choose Us</a>
          <a href="#schedule-meeting" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('schedule-meeting');}}>Schedule</a>
          <a href="#contact" className="nav-link nav-link-cta" onClick={(e) => {e.preventDefault(); scrollToSection('contact');}}>
            Contact Us <FaArrowRight style={{ marginLeft: '5px', fontSize: '0.8rem' }} />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header; 