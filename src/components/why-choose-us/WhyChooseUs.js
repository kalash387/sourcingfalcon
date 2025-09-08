import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobeAmericas, FaShieldAlt, FaClock, FaCheckCircle, FaTools, FaRegListAlt, FaInfoCircle, FaPercentage, FaMapMarkerAlt, FaUserShield, FaAngleDown, FaAngleRight, FaQuoteLeft } from 'react-icons/fa';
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

  // Stats for visual impact
  const stats = [
    { number: "100%", label: "Verified Suppliers" },
    { number: "12%", label: "Average Cost Savings" },
    { number: "6 hr", label: "Response Time" }
  ];

  // Countries where SourcingFalcon operates
  const countries = [
    { name: "India", icon: <FaMapMarkerAlt /> },
    { name: "Vietnam", icon: <FaMapMarkerAlt /> },
    { name: "China", icon: <FaMapMarkerAlt /> },
    { name: "USA", icon: <FaMapMarkerAlt /> },
    { name: "Canada", icon: <FaMapMarkerAlt /> }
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
        </motion.div>

        {/* Journey-inspired storytelling layout */}
        <div className="sourcing-journey">
          {/* Step 1: The Challenge */}
          <motion.div 
            className="journey-step challenge-step"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="step-content">
              <div className="step-number">01</div>
              <h3 className="step-title">The Challenge</h3>
              <div className="quote-box">
                <FaQuoteLeft className="quote-icon" />
                <p className="quote-text">
                  Navigating global sourcing can be overwhelming, especially with the uncertainty of online marketplaces. Many listings look promising but don't always reflect reality.
                </p>
              </div>
              <div className="journey-arrow">
                <FaAngleDown size={24} />
              </div>
            </div>
          </motion.div>

          {/* Step 2: Our Solution */}
          <motion.div 
            className="journey-step solution-step"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="step-content">
              <div className="step-number">02</div>
              <h3 className="step-title">Our Solution</h3>
              <p className="step-description">
              We simplify sourcing by managing your machining parts from start to finish, ensuring quality, reliability, and cost savings every step of the way.
              </p>
              
              <div className="countries-list">
                {countries.map((country, index) => (
                  <motion.div 
                    key={index}
                    className="country-tag"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                  >
                    {country.icon}
                    <span>{country.name}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="journey-arrow">
                <FaAngleDown size={24} />
              </div>
            </div>
          </motion.div>

          {/* Step 3: The Results */}
          <motion.div 
            className="journey-step results-step"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="step-content">
              <div className="step-number">03</div>
              <h3 className="step-title">The Results</h3>
              <p className="step-description">
                With our deep supplier relationships and on-ground third party inspections, you get more than just competitive pricing—you get total peace of mind.
              </p>
              <div className="stats-container">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <span className="stat-number">{stat.number}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Benefits Section */}
        <motion.div 
          className="benefits-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>Our Core Benefits</h3>
          <div className="heading-underline"></div>
        </motion.div>

        <div className="features-grid">
          {differentiators.map((diff, index) => (
            <motion.div 
              key={index}
              className="flip-card-container"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="feature-icon">
                      {diff.icon}
                    </div>
                    <h3 className="feature-title">{diff.title}</h3>
                    <div className="flip-indicator">
                      <FaInfoCircle size={14} />
                    </div>
                  </div>
                  <div className="flip-card-back">
                    <div className="back-icon">{diff.icon}</div>
                    <h3 className="feature-title back-title">{diff.title}</h3>
                    <div className="description-divider"></div>
                    <p className="feature-description">{diff.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;