import React from 'react';
import { motion } from 'framer-motion';
import { FaFeather, FaBullseye, FaShieldAlt } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Who We Are</h2>
          <p className="section-description">
            SourcingFalcon is a tech-driven platform that connects businesses with reliable global manufacturers. 
            We specialize in streamlining the sourcing process, ensuring quality, and delivering on time—every time.
          </p>
          <p className="section-subtitle">
            Our mission is to empower businesses with efficient, transparent, and innovative sourcing solutions
          </p>
        </motion.div>

        <motion.div 
          className="values-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Speed */}
          <div className="value-card">
            <div className="value-icon">
              <FaFeather size={36} />
            </div>
            <h3 className="value-title">Speed</h3>
            <p className="value-description">
              Fast sourcing with our global network, cutting down procurement timelines by 50%
            </p>
          </div>

          {/* Precision */}
          <div className="value-card">
            <div className="value-icon">
              <FaBullseye size={36} />
            </div>
            <h3 className="value-title">Precision</h3>
            <p className="value-description">
              We ensure every detail meets your standards with our meticulous quality control processes
            </p>
          </div>

          {/* Strength */}
          <div className="value-card">
            <div className="value-icon">
              <FaShieldAlt size={36} />
            </div>
            <h3 className="value-title">Strength</h3>
            <p className="value-description">
              Robust partnerships for reliable results, building resilient supply chains that withstand market volatility
            </p>
          </div>
        </motion.div>

        <motion.div 
          className="about-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="team-description">
            Our team of industry experts brings decades of combined experience in global manufacturing, 
            logistics, and quality control, ensuring your products are sourced with the highest standards.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 