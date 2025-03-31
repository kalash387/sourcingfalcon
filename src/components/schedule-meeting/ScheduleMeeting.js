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
          opacity="0.05"
        >
          {/* Gear (representing machining) */}
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 4 L12 6" />
          <path d="M12 18 L12 20" />
          <path d="M4 12 L6 12" />
          <path d="M18 12 L20 12" />
          <path d="M6.34 6.34 L7.76 7.76" />
          <path d="M16.24 16.24 L17.66 17.66" />
          <path d="M6.34 17.66 L7.76 16.24" />
          <path d="M16.24 7.76 L17.66 6.34" />
          
          {/* Falcon silhouette */}
          <path d="M9 9 C9 9 10 8 12 8 C14 8 15 9 15 9" />
          <path d="M8 10 C8 10 10 13 12 13 C14 13 16 10 16 10" />
          <path d="M12 13 L12 15" />
          <path d="M10 15 L14 15" />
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
          <h2 className="section-title">Streamline Your Machining Parts Sourcing</h2>
          <p className="section-subtitle">
            Schedule a free 30-minute consultation with our experts to discuss your machining parts requirements and discover how we can help you save costs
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
            <p className="card-subtitle">Our sourcing experts will analyze your machining needs and connect you with verified suppliers in India, Vietnam, and the Philippines</p>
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
                  placeholder="Tell us about your machining parts requirements, quantities, and any technical specifications..."
                ></textarea>
              </div>
            </div>
            
            <div className="form-submit">
              <button 
                type="submit" 
                className="submit-button"
              >
                Book Your Free Consultation
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleMeeting; 