import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaMoneyBillWave, FaCogs } from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <FaCheck size={36} />,
      title: 'Reliability',
      text: 'Ensuring dependable sourcing services that clients can trust.'
    },
    {
      icon: <FaMoneyBillWave size={36} />,
      title: 'Cost-Effectiveness',
      text: 'Offering solutions that are economically advantageous without compromising on quality.'
    },
    {
      icon: <FaCogs size={36} />,
      title: 'Specialization in Machining Parts',
      text: 'Focusing expertise on the procurement of machining components to meet specific client needs.'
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