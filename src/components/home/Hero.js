import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-gradient-bg"></div>

      <div className="container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Simplify your sourcing, Amplify your savings!
          </motion.span>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Your Strategic Partner <br />
            <span className="text-gradient">For Machining Parts</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Connecting you with trusted suppliers in India, Vietnam, and China.
            Get quality machining parts at competitive prices.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a href="#contact" className="hero-button primary">
              Get a Free Quote <FaArrowRight />
            </a>
            <a href="#services" className="hero-button secondary">
              Our Services
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-decoration"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="geometric-shape shape-1"></div>
          <div className="geometric-shape shape-2"></div>
          <div className="geometric-shape shape-3"></div>
        </motion.div>
      </div>

      <div className="hero-divider">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 200" preserveAspectRatio="none">
  {/* Definitions for gradients and filters */}
  <defs>
    {/* Main background gradient */}
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#0a1930" stopOpacity="1" />
      <stop offset="50%" stopColor="#0f2e5a" stopOpacity="1" />
      <stop offset="100%" stopColor="#0a1930" stopOpacity="1" />
    </linearGradient>
    
    {/* Accent gradient for detail elements */}
    <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#4a6fa5" stopOpacity="0.2" />
      <stop offset="50%" stopColor="#8babd3" stopOpacity="0.4" />
      <stop offset="100%" stopColor="#4a6fa5" stopOpacity="0.2" />
    </linearGradient>
    
    {/* Subtle shine effect */}
    <linearGradient id="shineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
    </linearGradient>
    
    {/* Glow filter for star elements */}
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
  
  {/* Background layer with subtle cosmic texture */}
  <rect x="0" y="0" width="1200" height="200" fill="url(#bgGradient)" />
  
  {/* Nebula-like cloud effects */}
  <path d="M0,100 Q300,50 600,120 T1200,80 V200 H0 Z" 
        fill="#122b4e" opacity="0.3" />
  <path d="M0,120 Q400,70 700,140 T1200,100 V200 H0 Z" 
        fill="#1d3c66" opacity="0.2" />
  
  {/* Primary waves with flowing effect */}
  <path d="M0,80 
         C150,40 300,120 450,90 
         C600,60 750,110 900,70 
         C1050,30 1150,100 1200,80 
         L1200,200 L0,200 Z" 
        fill="#0d2448" opacity="0.9" />
        
  <path d="M0,100 
         C200,80 350,130 500,100 
         C650,70 800,120 950,90 
         C1100,60 1150,110 1200,100 
         L1200,200 L0,200 Z" 
        fill="#183860" opacity="0.8" />
  
  {/* Accent layer with shine */}
  <path d="M0,130 
         C180,110 300,150 500,120 
         C700,90 900,140 1200,110 
         L1200,200 L0,200 Z" 
        fill="url(#accentGradient)" />
  
  <path d="M0,150 
         C250,140 400,160 600,140 
         C800,120 1000,150 1200,130 
         L1200,200 L0,200 Z" 
        fill="url(#shineGradient)" />
        
  {/* Subtle star dots */}
  <g filter="url(#glow)">
    <circle cx="100" cy="40" r="1" fill="#ffffff" opacity="0.8" />
    <circle cx="400" cy="30" r="1.2" fill="#ffffff" opacity="0.7" />
    <circle cx="700" cy="50" r="1" fill="#ffffff" opacity="0.9" />
    <circle cx="900" cy="25" r="1.5" fill="#ffffff" opacity="0.8" />
    <circle cx="1100" cy="45" r="1" fill="#ffffff" opacity="0.7" />
    <circle cx="230" cy="60" r="1" fill="#ffffff" opacity="0.6" />
    <circle cx="550" cy="25" r="1.3" fill="#ffffff" opacity="0.8" />
    <circle cx="820" cy="70" r="1" fill="#ffffff" opacity="0.7" />
    <circle cx="1050" cy="35" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="330" cy="45" r="1" fill="#ffffff" opacity="0.8" />
    <circle cx="650" cy="55" r="1.4" fill="#ffffff" opacity="0.7" />
    <circle cx="950" cy="40" r="1.1" fill="#ffffff" opacity="0.8" />
  </g>
  
  {/* Constellation line accents */}
  <path d="M100,40 L230,60 L330,45 L400,30" stroke="#ffffff" strokeWidth="0.3" opacity="0.3" />
  <path d="M550,25 L650,55 L700,50 L820,70" stroke="#ffffff" strokeWidth="0.3" opacity="0.3" />
  <path d="M900,25 L950,40 L1050,35 L1100,45" stroke="#ffffff" strokeWidth="0.3" opacity="0.3" />
</svg>
      </div>
    </section>
  );
};

export default Hero; 