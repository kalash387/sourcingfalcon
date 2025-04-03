import React from 'react';
import { motion } from 'framer-motion';
import { FaFeather, FaBullseye, FaShieldAlt } from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <FaFeather size={36} />,
      title: 'Speed',
      text: 'Fast sourcing with our global network, cutting procurement timelines by 50%'
    },
    {
      icon: <FaBullseye size={36} />,
      title: 'Precision',
      text: 'Ensuring every detail meets your standards with meticulous quality control'
    },
    {
      icon: <FaShieldAlt size={36} />,
      title: 'Strength',
      text: 'Robust partnerships building resilient supply chains that withstand volatility'
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        {/* Header Section */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Who We Are</h2>
          <div className="intro-text">
            <p className="highlight-text">
              Connecting buyers with trusted suppliers across India, Vietnam, and China
            </p>
            <p className="supporting-text">
              We provide reliable, cost-effective sourcing solutions for machining parts, helping businesses save costs and gain peace of mind through end-to-end services.
            </p>
          </div>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          className="values-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {values.map((value, index) => (
            <div className="value-card" key={index}>
              <div className="value-icon">{value.icon}</div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-text">{value.text}</p>
            </div>
          ))}
        </motion.div>

        {/* Footer Section */}
        <motion.div
          className="about-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="footer-content">
            <h4 className="footer-title">Seamless Procurement</h4>
            <p className="footer-text">
              From DFM consulting and RFQ management to quality assurance and delivery tracking—we make sourcing easy, efficient, and risk-free.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;