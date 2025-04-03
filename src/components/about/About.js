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
          <h2 className="section-title-services">Who We Are</h2>
          <p className="section-description">
            We specialize in connecting buyers with trusted suppliers across India, Vietnam, and the Philippines, providing reliable and cost-effective sourcing solutions for machining parts. Our mission is to help businesses achieve cost savings and peace of mind through our end-to-end sourcing services.
          </p>
          <p className="section-subtitle">
            With our network of verified suppliers, we handle every aspect of the sourcing process. From DFM consulting to optimize your designs for production, to RFQ management that delivers fast and transparent quotes, we ensure you get the best pricing and terms. We also manage purchase order processing, quality assurance with third-party audits, and delivery tracking—all at your fingertips.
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
            We make sourcing easy, efficient, and risk-free, ensuring a seamless procurement process from RFQ to Delivery.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 