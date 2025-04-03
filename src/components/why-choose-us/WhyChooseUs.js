import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobeAmericas, FaShieldAlt, FaClock, FaCheckCircle, FaTools, FaRegListAlt, FaQuoteLeft } from 'react-icons/fa';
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
          <h2 className="section-title-services">Why Choose SourcingFalcon?</h2>
          <p className="section-subtitle">
            Reliable Sourcing Without the Risk
          </p>
          <p className="section-description">
            Navigating global sourcing can be overwhelming, especially with the uncertainty of online marketplaces. Many listings look promising but don't always reflect reality. We take the guesswork out of sourcing by connecting you with trusted and verified suppliers in India, Vietnam, and China—ensuring quality, reliability, and real cost savings.
          </p>
          <p className="section-description">
            With our deep supplier relationships and on-ground third party inspections, you get more than just competitive pricing—you get total peace of mind.
          </p>
        </motion.div>

        <div className="features-grid">
          {differentiators.map((diff, index) => (
            <motion.div 
              key={index}
              className="feature-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <div className="feature-icon">
                {diff.icon}
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{diff.title}</h3>
                <p className="feature-description">
                  {diff.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div 
          className="testimonial"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="quote-icon">
            <FaQuoteLeft size={40} />
          </div>
          <div className="testimonial-content">
            <p className="testimonial-text">
              "SourcingFalcon transformed our supply chain—fast, reliable, and hassle-free! 
              Their team's expertise and technology platform made finding the right manufacturer 
              incredibly simple, cutting our sourcing time in half."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2" className="avatar-icon">
                  <path d="M13 16.24h9c0-1.7-.85-2.77-2-3.4.5-1.78-.48-3.43-2-3.62.15-1.7-.7-3.08-2-3.32v.1c-1-.63-2.16-.96-3.35-.96-1.1 0-2.17.25-3.1.71" />
                </svg>
              </div>
              <div className="author-info">
                <p className="author-name">Sarah Johnson</p>
                <p className="author-title">CEO, TechGear Innovations</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs; 