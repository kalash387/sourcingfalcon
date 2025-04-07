import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import logo from '../../assets/logo.png';
import './Header.css';

// Logo component using the imported PNG
const CompanyLogo = () => (
  <div className="logo-container">
    <div className="logo-icon">
      <img 
        src={logo} 
        alt="SourcingFalcon Logo" 
        className="logo-img" 
        loading="eager"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
    <span className="logo-text"></span>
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
          <CompanyLogo />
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