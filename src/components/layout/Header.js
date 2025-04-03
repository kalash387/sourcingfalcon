import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import './Header.css';

// Custom falcon logo SVG
const tempLogo = (
  <div className="logo-container">
    <div className="logo-icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" strokeWidth="1.5" className="logo-svg">
        {/* Gear (representing machining) */}
        <circle cx="12" cy="12" r="8" fill="none" stroke="#1E3A8A" strokeWidth="0.75" />
        <circle cx="12" cy="12" r="2" fill="#1E3A8A" />
        <path d="M12 4 L12 6" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M12 18 L12 20" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M4 12 L6 12" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M18 12 L20 12" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M6.34 6.34 L7.76 7.76" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M16.24 16.24 L17.66 17.66" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M6.34 17.66 L7.76 16.24" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M16.24 7.76 L17.66 6.34" stroke="#1E3A8A" strokeWidth="1.5" />
        
        {/* Falcon silhouette */}
        <path d="M9 9 C9 9 10 8 12 8 C14 8 15 9 15 9" stroke="#1E3A8A" strokeWidth="1.2" fill="none" />
        <path d="M8 10 C8 10 10 13 12 13 C14 13 16 10 16 10" stroke="#1E3A8A" strokeWidth="1.2" fill="none" />
        <path d="M12 13 L12 15" stroke="#1E3A8A" strokeWidth="1.2" />
        <path d="M10 15 L14 15" stroke="#1E3A8A" strokeWidth="1.2" />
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
        <a href="#home" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('home');}}>Home</a>
        <a href="#about" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('about');}}>About Us</a>
          <a href="#services" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('services');}}>Services</a>
          <a href="#why-choose-us" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('why-choose-us');}}>Why Choose Us</a>
          <a href="#schedule-meeting" className="nav-link" onClick={(e) => {e.preventDefault(); scrollToSection('schedule-meeting');}}>Schedule</a>
          <a href="#contact" className="nav-link nav-link-cta" onClick={(e) => {e.preventDefault(); scrollToSection('contact');}}>
            Book an RFQ call <FaArrowRight style={{ marginLeft: '5px', fontSize: '0.8rem' }} />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header; 