import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FaChartLine, FaCalendarCheck, FaCheckCircle, FaArrowRight, FaGlobeAsia, FaIndustry, FaShip, FaCodeBranch } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const controls = useAnimation();
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);
  
  // Advanced animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      {/* Enhanced Background Elements */}
      <div className="hero-background">
        {/* Background gradient and grid are handled by CSS */}
      </div>
      
      {/* Enhanced Symmetrical Particle Elements */}
      <div className="particles-container">
        {Array.from({ length: 40 }).map((_, index) => (
          <motion.div
            key={index}
            className="particle"
            initial={{ 
              x: Math.random() * 120 - 60 + "%", 
              y: Math.random() * 120 - 60 + "%",
              opacity: 0,
              scale: Math.random() * 0.7 + 0.3
            }}
            animate={{ 
              x: [Math.random() * 120 - 60 + "%", Math.random() * 120 - 60 + "%"],
              y: [Math.random() * 120 - 60 + "%", Math.random() * 120 - 60 + "%"],
            }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse", 
              duration: Math.random() * 25 + 15
            }}
            style={{
              width: Math.random() * 15 + 5 + "px",
              height: Math.random() * 15 + 5 + "px",
              borderRadius: "50%",
              background: `rgba(${Math.floor(Math.random() * 100 + 150)}, ${Math.floor(Math.random() * 100 + 150)}, ${Math.floor(Math.random() * 100 + 150)}, ${Math.random() * 0.4 + 0.15})`,
              filter: "blur(3px)",
              "--travel-x": Math.random() * 200 - 100 + "px",
              "--travel-y": Math.random() * 200 - 100 + "px",
              "--opacity": Math.random() * 0.5 + 0.3
            }}
          />
        ))}
      </div>
      
      {/* Balanced Tech Elements */}
      <div className="tech-elements">
        {/* Left side elements */}
        <div className="tech-element left-tech">
          <FaGlobeAsia className="tech-icon" />
        </div>
        <div className="tech-element left-tech-2">
          <FaShip className="tech-icon" />
        </div>
        <div className="tech-element left-tech-3">
          <div className="circuit-board"></div>
        </div>
        
        {/* Right side elements */}
        <div className="tech-element right-tech">
          <FaIndustry className="tech-icon" />
        </div>
        <div className="tech-element right-tech-2">
          <FaCodeBranch className="tech-icon" />
        </div>
        <div className="tech-element right-tech-3">
          <div className="data-flow"></div>
        </div>
      </div>
      
      {/* Grid lines - symmetrical on both sides */}
      <div className="grid-lines">
        <div className="grid-line horizontal-top"></div>
        <div className="grid-line horizontal-bottom"></div>
        <div className="grid-line vertical-left"></div>
        <div className="grid-line vertical-right"></div>
      </div>
      
      {/* Enhanced Falcon Silhouette Background - centered */}
      <motion.div 
        className="falcon-background"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.18, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <svg 
          className="falcon-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        >
          <path d="M13 16.24h9c0-1.7-.85-2.77-2-3.4.5-1.78-.48-3.43-2-3.62.15-1.7-.7-3.08-2-3.32v.1c-1-.63-2.16-.96-3.35-.96-1.1 0-2.17.25-3.1.71" />
          <path d="M13 19.33l-3 1.33v-7.66l3-1.33v7.66z" />
          <path d="M13 13.11l-3-1.33 3-1.33 3 1.33-3 1.33z" />
          <path d="M9.67 8.33L13 9.67v-7.66l-3-1.33v7.66zM9.45 8.45L6 6.67v7.66l3 1.33v-7.66" />
        </svg>
      </motion.div>
      
      {/* Floating 3D Elements - balanced on both sides */}
      <div className="floating-3d-container">
        {/* Left side cubes */}
        {Array.from({ length: 2 }).map((_, index) => (
          <div 
            key={`left-cube-${index}`}
            className="floating-3d-element floating-cube"
            style={{
              left: `${Math.random() * 30 + 5}%`,
              top: `${Math.random() * 80 + 10}%`,
              "--travel-x": `${Math.random() * 80 - 40}px`,
              "--travel-y": `${Math.random() * 80 - 40}px`,
              "--travel-z": `${Math.random() * 80 - 40}px`,
              animationDelay: `${index * 2}s`
            }}
          ></div>
        ))}
        
        {/* Right side cubes */}
        {Array.from({ length: 2 }).map((_, index) => (
          <div 
            key={`right-cube-${index}`}
            className="floating-3d-element floating-cube"
            style={{
              left: `${Math.random() * 30 + 65}%`,
              top: `${Math.random() * 80 + 10}%`,
              "--travel-x": `${Math.random() * 80 - 40}px`,
              "--travel-y": `${Math.random() * 80 - 40}px`,
              "--travel-z": `${Math.random() * 80 - 40}px`,
              animationDelay: `${index * 2 + 1}s`
            }}
          ></div>
        ))}
        
        {/* Left side spheres */}
        {Array.from({ length: 2 }).map((_, index) => (
          <div 
            key={`left-sphere-${index}`}
            className="floating-3d-element floating-sphere"
            style={{
              left: `${Math.random() * 30 + 5}%`,
              top: `${Math.random() * 80 + 10}%`,
              "--travel-x": `${Math.random() * 80 - 40}px`,
              "--travel-y": `${Math.random() * 80 - 40}px`,
              "--travel-z": `${Math.random() * 80 - 40}px`,
              animationDelay: `${index * 2 + 2}s`
            }}
          ></div>
        ))}
        
        {/* Right side spheres */}
        {Array.from({ length: 2 }).map((_, index) => (
          <div 
            key={`right-sphere-${index}`}
            className="floating-3d-element floating-sphere"
            style={{
              left: `${Math.random() * 30 + 65}%`,
              top: `${Math.random() * 80 + 10}%`,
              "--travel-x": `${Math.random() * 80 - 40}px`,
              "--travel-y": `${Math.random() * 80 - 40}px`,
              "--travel-z": `${Math.random() * 80 - 40}px`,
              animationDelay: `${index * 2 + 3}s`
            }}
          ></div>
        ))}
      </div>
      
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.h1 
            className="hero-title"
            variants={itemVariants}
          >
            SourcingFalcon
            <br />
            Your trusted sourcing partner for machining parts.
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            variants={itemVariants}
          >
            Simplify your sourcing, amplify your savings. With our trusted network of suppliers, we offer reliable, cost-effective sourcing for your machining components, backed by our strong channel partnerships and service expertise.
          </motion.p>
          
          <motion.div
            className="hero-cta"
            variants={itemVariants}
          >
            <button className="hero-button">
              Get Your RFQ For Free <FaArrowRight style={{ marginLeft: '10px' }} />
            </button>
          </motion.div>
          
          {/* Enhanced Trust Signals */}
          <motion.div 
            className="trust-signals"
            variants={itemVariants}
          >
            <motion.div 
              className="trust-signal-item"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="trust-signal-icon">
                <FaChartLine size={28} />
              </div>
              <p className="trust-signal-text">100+ Global Partners</p>
            </motion.div>
            
            <motion.div 
              className="trust-signal-item"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="trust-signal-icon">
                <FaCalendarCheck size={28} />
              </div>
              <p className="trust-signal-text">10+ Years Experience</p>
            </motion.div>
            
            <motion.div 
              className="trust-signal-item"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="trust-signal-icon">
                <FaCheckCircle size={28} />
              </div>
              <p className="trust-signal-text">500+ Successful Projects</p>
            </motion.div>
          </motion.div>
          
          {/* Tech decorations - symmetrical placement */}
          <div className="tech-decoration left-dots">
            <div className="tech-decoration-dots">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={`left-dot-${index}`} className="tech-dot" style={{ 
                  animationDelay: `${index * 0.2}s`,
                  left: `${25 + Math.cos(index * (Math.PI / 5)) * 25}px`,
                  top: `${25 + Math.sin(index * (Math.PI / 5)) * 25}px`
                }}></div>
              ))}
            </div>
          </div>
          
          <div className="tech-decoration right-dots">
            <div className="tech-decoration-dots">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={`right-dot-${index}`} className="tech-dot" style={{ 
                  animationDelay: `${index * 0.2}s`,
                  left: `${25 + Math.cos(index * (Math.PI / 5)) * 25}px`,
                  top: `${25 + Math.sin(index * (Math.PI / 5)) * 25}px`
                }}></div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <p className="scroll-indicator-text">Scroll Down</p>
        <div className="scroll-indicator-arrow"></div>
      </div>
    </section>
  );
};

export default Hero; 