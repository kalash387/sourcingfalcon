import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedinIn, FaTwitter, FaCloudUploadAlt } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send the data to a server
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! We will get back to you shortly.');
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Start Sourcing With Confidence</h2>
          <p className="section-subtitle">
            Upload your drawings today and receive a response within 24 hours. Let's build a smarter, more efficient supply chain together.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-info"
          >
            <h3 className="contact-info-title">Contact Information</h3>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="contact-item-title">Email</h4>
                  <a href="mailto:info@sourcingfalcon.com" className="contact-link">
                    info@sourcingfalcon.com
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h4 className="contact-item-title">Phone</h4>
                  <a href="tel:+18007687723" className="contact-link">
                    +1-800-SOURCE
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="contact-item-title">Headquarters</h4>
                  <p className="contact-address">
                    Toronto, Canada
                  </p>
                </div>
              </div>
            </div>
            
            <div className="social-connect">
              <h4 className="social-title">Connect With Us</h4>
              <div className="social-links">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaLinkedinIn size={24} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaTwitter size={24} />
                </a>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-form-container"
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label className="form-label" htmlFor="contactName">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="name"
                  value={contactForm.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="John Smith"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="contactEmail">
                  Email Address
                </label>
                <input
                  type="email"
                  id="contactEmail"
                  name="email"
                  value={contactForm.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="contactSubject">
                  Subject
                </label>
                <input
                  type="text"
                  id="contactSubject"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Inquiry about your services"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="contactMessage">
                  Message
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  value={contactForm.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className="form-textarea"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <div className="form-group file-upload">
                <label className="form-label file-label">
                  <FaCloudUploadAlt size={20} style={{ marginRight: '8px' }} />
                  Upload Drawings (optional)
                </label>
                <input
                  type="file"
                  multiple
                  className="file-input"
                />
                <p className="file-help-text">Max file size: 10MB. Supported formats: PDF, DXF, DWG, STEP</p>
              </div>
              
              <div className="form-submit">
                <button 
                  type="submit" 
                  className="submit-button"
                >
                  Get Your RFQ For Free
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 