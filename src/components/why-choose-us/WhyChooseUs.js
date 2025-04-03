import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobeAmericas, FaShieldAlt, FaClock, FaCheckCircle, FaTools, FaRegListAlt } from 'react-icons/fa';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const differentiators = [
    {
      icon: <FaGlobeAmericas size={40} />,
      title: 'Access Trusted Suppliers',
      description: 'Every partner in our network is carefully vetted to ensure they meet high industry standards.'
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: 'Cost Savings',
      description: 'Benefit from our strong supplier relationships and secure better pricing than direct negotiations.'
    },
    {
      icon: <FaClock size={40} />,
      title: 'Fast Response',
      description: 'Upload your drawings and get a detailed response in less than 24 hours.'
    },
    {
      icon: <FaCheckCircle size={40} />,
      title: 'Quality Assurance',
      description: 'Access on-demand third-party quality audits to ensure consistent, reliable products.'
    },
    {
      icon: <FaTools size={40} />,
      title: 'Simplified Sourcing',
      description: 'We help you throughout the entire sourcing process, from connecting you with the right suppliers to securing the best price and tracking deliveries.'
    },
    {
      icon: <FaRegListAlt size={40} />,
      title: 'Track Delivery',
      description: 'Get delivery updates at your fingertips.'
    }
  ];

  return (
    <section className="why-choose-section" id="why-choose-us">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Why Choose SourcingFalcon?</h2>
          <p className="section-subtitle">Reliable Sourcing Without the Risk</p>
          <div className="intro-text">
            <p className="intro-paragraph">
              Navigating global sourcing can be overwhelming, especially with the uncertainty of online marketplaces. Many listings look promising but don't always reflect reality. We take the guesswork out of sourcing by connecting you with trusted and verified suppliers in India, Vietnam, and China—ensuring quality, reliability, and real cost savings.
            </p>
            <p className="intro-paragraph">
              With our deep supplier relationships and on-ground third party inspections, you get more than just competitive pricing—you get total peace of mind.
            </p>
          </div>
        </motion.div>

        <div className="features-grid">
          {differentiators.map((diff, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -8 }}
            >
              <div className="feature-icon">{diff.icon}</div>
              <h3 className="feature-title">{diff.title}</h3>
              <p className="feature-description">{diff.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;