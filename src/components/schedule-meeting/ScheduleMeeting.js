import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaRegClock, FaUser, FaEnvelope, FaBuilding, FaCommentDots } from 'react-icons/fa';
import './ScheduleMeeting.css';

const ScheduleMeeting = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    preferredDate: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send the data to a server
    console.log('Form submitted:', formData);
    alert('Thank you for scheduling a meeting! We will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      company: '',
      preferredDate: '',
      message: ''
    });
  };

  return (
    <section className="schedule-section" id="schedule-meeting">
      {/* Subtle Falcon Background */}
      <div className="falcon-background">
        <svg 
          width="400" 
          height="400" 
          viewBox="0 0 24 24"
          fill="#1E3A8A"
        >
          <path d="M13 16.24h9c0-1.7-.85-2.77-2-3.4.5-1.78-.48-3.43-2-3.62.15-1.7-.7-3.08-2-3.32v.1c-1-.63-2.16-.96-3.35-.96-1.1 0-2.17.25-3.1.71" />
          <path d="M13 19.33l-3 1.33v-7.66l3-1.33v7.66z" />
          <path d="M13 13.11l-3-1.33 3-1.33 3 1.33-3 1.33z" />
          <path d="M9.67 8.33L13 9.67v-7.66l-3-1.33v7.66zM9.45 8.45L6 6.67v7.66l3 1.33v-7.66" />
        </svg>
      </div>
      
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            Schedule a free 30-minute consultation to discuss your sourcing needs. We'll help you find the perfect solution
          </p>
        </motion.div>

        <motion.div 
          className="schedule-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="card-header">
            <div className="calendar-icon">
              <FaCalendarAlt size={36} />
            </div>
            <h3 className="card-title">Book Your Free Consultation</h3>
            <p className="card-subtitle">Our experts will analyze your needs and recommend the best sourcing strategy</p>
          </div>
          
          {/* This could be replaced with a Calendly embed in a real implementation */}
          <form onSubmit={handleSubmit} className="schedule-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  Full Name
                </label>
                <div className="input-group">
                  <div className="input-icon">
                    <FaUser />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="John Smith"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <div className="input-group">
                  <div className="input-icon">
                    <FaEnvelope />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="company">
                  Company Name
                </label>
                <div className="input-group">
                  <div className="input-icon">
                    <FaBuilding />
                  </div>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="preferredDate">
                  Preferred Date/Time
                </label>
                <div className="input-group">
                  <div className="input-icon">
                    <FaRegClock />
                  </div>
                  <input
                    type="datetime-local"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="message">
                Message
              </label>
              <div className="input-group">
                <div className="textarea-icon">
                  <FaCommentDots />
                </div>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="form-textarea"
                  placeholder="Tell us about your sourcing needs..."
                ></textarea>
              </div>
            </div>
            
            <div className="form-submit">
              <button 
                type="submit" 
                className="submit-button"
              >
                Schedule Meeting
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleMeeting; 