import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobeAmericas, FaMicrochip, FaChartLine, FaHeadset, FaQuoteLeft } from 'react-icons/fa';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const differentiators = [
    {
      icon: <FaGlobeAmericas size={40} />,
      title: 'Global Reach, Local Expertise',
      description: 'Access to manufacturers in 50+ countries.'
    },
    {
      icon: <FaMicrochip size={40} />,
      title: 'Tech-Driven Efficiency',
      description: 'Our platform uses AI to match you with the best suppliers.'
    },
    {
      icon: <FaChartLine size={40} />,
      title: 'Transparent Process',
      description: 'Real-time updates on your sourcing journey.'
    },
    {
      icon: <FaHeadset size={40} />,
      title: 'Dedicated Support',
      description: 'A team of experts to guide you every step of the way.'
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
          <h2 className="section-title">Why SourcingFalcon?</h2>
          <p className="section-subtitle">
            We combine technological innovation with industry expertise to transform your supply chain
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