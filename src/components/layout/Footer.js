import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaEnvelope, FaArrowRight, FaChevronUp } from 'react-icons/fa';
import './Footer.css';

// Custom falcon logo SVG (white version for dark footer)
const FalconLogo = () => (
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
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email && !submitting) {
      setSubmitting(true);
      
      try {
        // Replace with your actual Formspree endpoint for newsletter signups
        const response = await fetch("https://formspree.io/f/xyzebeqw", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            subject: "Newsletter Subscription",
            source: "Newsletter Sign-up"
          }),
        });
        
        if (response.ok) {
          setSubscribed(true);
          setEmail('');
          // Reset after 3 seconds
          setTimeout(() => {
            setSubscribed(false);
          }, 3000);
        } else {
          console.error("Form submission error:", await response.text());
          alert("There was an error subscribing. Please try again.");
        }
      } catch (error) {
        console.error("Submission error:", error);
        alert("There was an error subscribing. Please try again.");
      } finally {
        setSubmitting(false);
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      {/* Simple wave at top */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="wave-path">
            <path d="M0,0 C50,40 150,0 200,20 C250,40 300,10 350,30 C400,50 450,20 500,15 C550,10 600,30 650,25 C700,20 750,40 800,30 C850,20 900,10 950,20 C1000,30 1050,5 1100,15 C1150,25 1200,10 1250,20 C1300,30 1350,5 1400,15 C1450,25 1500,5 1550,10 C1600,15 1650,30 1700,20 C1750,10 1800,30 1850,25 C1900,20 1950,5 2000,15 L2000,40 L0,40 Z" />
          </clipPath>
        </defs>
      </svg>
      
      <div className="container">
        <div className="footer-main">
          {/* Logo and brief description */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <FalconLogo />
            </Link>
            <p className="footer-tagline">
              Your trusted sourcing partner connecting you with verified suppliers in India, Vietnam, and China.
            </p>
            <div className="social-links">
              <a href="https://linkedin.com/company/sourcingfalcon" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
          
          {/* Stay Updated Section */}
          <div className="footer-stay-updated">
            <h3 className="updated-heading">Stay Updated</h3>
            <p className="updated-text">Get the latest sourcing insights and industry updates.</p>
            
            <form onSubmit={handleSubmit} className="subscribe-form">
              <div className="form-input-container">
                <FaEnvelope className="input-icon" />
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="subscribe-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  name="_replyto" // Formspree identifier
                />
                {/* Hidden Formspree fields */}
                <input type="hidden" name="_subject" value="New newsletter subscription" />
                <input type="hidden" name="_source" value="Newsletter form" />
              </div>
              <button 
                type="submit" 
                className="subscribe-button"
                disabled={submitting}
              >
                {subscribed ? "Thank you!" : submitting ? "Subscribing..." : <>Subscribe <FaArrowRight className="btn-icon" /></>}
              </button>
            </form>
          </div>
        </div>
        
        {/* Divider */}
        <div className="footer-divider">
          <div className="divider-accent"></div>
        </div>
        
        {/* Copyright and minimal legal links */}
        <div className="footer-bottom">
          <p className="copyright-text">&copy; {new Date().getFullYear()} SourcingFalcon. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy-policy" className="legal-link">Privacy</Link>
            <Link to="/terms-of-service" className="legal-link">Terms</Link>
          </div>
        </div>
      </div>
      
      {/* Scroll to top button */}
      <button onClick={scrollToTop} className="scroll-to-top">
        <FaChevronUp />
      </button>
    </footer>
  );
};

export default Footer; 