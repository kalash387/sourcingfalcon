import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaClipboardCheck, FaTruck, FaIndustry, FaArrowRight } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaSearch size={36} />,
      title: 'Product Sourcing',
      description: 'Find the best manufacturers for your products, anywhere in the world. We connect you with reliable partners.'
    },
    {
      icon: <FaClipboardCheck size={36} />,
      title: 'Quality Assurance',
      description: 'Rigorous quality checks to meet your specifications. We ensure your products meet all standards and requirements.'
    },
    {
      icon: <FaTruck size={36} />,
      title: 'Supply Chain Management',
      description: 'End-to-end solutions for seamless logistics. Optimize your entire supply chain for maximum efficiency.'
    },
    {
      icon: <FaIndustry size={36} />,
      title: 'Custom Manufacturing',
      description: 'Tailored production to bring your ideas to life. Turn your concepts into reality with our manufacturing expertise.'
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions to streamline your manufacturing and sourcing needs
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">
                {service.description}
              </p>
              <div className="service-link">
                <a href="#contact" className="learn-more">
                  Learn More <FaArrowRight className="arrow-icon" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="services-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a href="#contact" className="btn-primary service-button">
            Ready to Get Started? Let's Talk
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 