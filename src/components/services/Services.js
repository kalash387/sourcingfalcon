import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaFileInvoiceDollar, FaClipboardCheck, FaTruck, FaSearchLocation, FaFileContract, FaShip, FaArrowRight, FaInfoCircle } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaTools size={36} />,
      title: 'Design for Manufacturing (DFM) Consulting',
      description: 'Before production begins, our experts work with your team to optimize designs for cost-effective manufacturing, ensuring efficiency without compromising quality.'
    },
    {
      icon: <FaFileInvoiceDollar size={36} />,
      title: 'Competitive quoting against your RFQ',
      description: 'We source competitive quotes from our trusted supplier network, ensuring that you receive the best pricing and terms without the back-and-forth.'
    },
    {
      icon: <FaClipboardCheck size={36} />,
      title: 'PO Processing & Order submission',
      description: 'Once you approve a supplier, we handle the purchase order process, ensuring accurate documentation and smooth transactions.'
    },
    {
      icon: <FaTruck size={36} />,
      title: 'Delivery Tracking & Supply Chain Visibility',
      description: 'Gain real-time updates on order status, so you\'re never left wondering where your shipment is.'
    },
    {
      icon: <FaSearchLocation size={36} />,
      title: 'In-Factory Quality Inspections',
      description: 'We provide on demand on site inspections, ensuring compliance with your quality standards.'
    },
    // {
    //   icon: <FaFileContract size={36} />,
    //   title: 'Legal & Shipment Paperwork',
    //   description: 'We take care of all export documentation, compliance checks, and certifications, so your shipments move smoothly through international borders.'
    // },
    {
      icon: <FaShip size={36} />,
      title: 'Customs & Brokerage Services',
      description: 'From customs clearance to final-mile delivery, we manage the entire import process, helping you avoid unexpected delays and hidden fees.'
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
              className="flip-card-container"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className="service-icon">
                      {service.icon}
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <div className="flip-indicator">
                      <FaInfoCircle size={14} />
                    </div>
                  </div>
                  <div className="flip-card-back">
                    <div className="back-icon">{service.icon}</div>
                    <h3 className="service-title back-title">{service.title}</h3>
                    <div className="description-divider"></div>
                    <p className="service-description">{service.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="services-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a href="#contact" className="cta-button">
            Start Sourcing With Confidence
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;