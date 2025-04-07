import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';
import './ScheduleMeeting.css';

const ScheduleMeeting = () => {
  // Cal.com meeting URL
  const calMeetingUrl = "https://cal.com/sourcingfalcon/30min";

  const redirectToCalendar = () => {
    window.open(calMeetingUrl, '_blank');
  };

  return (
    <section className="schedule-section" id="schedule-meeting">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title-meeting">Streamline Your Machining Parts Sourcing</h2>
          <p className="section-subtitle-meeting">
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
            <h3 className="card-title">Let’s Grab a Coffee & Chat – It’s on Us! ☕</h3>
            <p className="card-subtitle">Our sourcing experts will analyze your machining needs and connect you with verified suppliers in India, Vietnam, and the China</p>
          </div>
          
          {/* Simple Cal.com Integration */}
          <div className="cal-container">
            <div className="cal-description">
              <h3>Schedule a Meeting With Our Team</h3>
              <p>Choose a convenient time from our calendar for your free 30-minute consultation.</p>
              
              <div className="meeting-benefits">
                <h3>Benefits of a Consultation</h3>
                <ul>
                  <li>
                    <span className="benefit-text">Discuss your specific requirements with our sourcing experts</span>
                  </li>
                  <li>
                    <span className="benefit-text">Learn about cost-effective sourcing options</span>
                  </li>
                  <li>
                    <span className="benefit-text">Get insights into manufacturing capabilities in Asia</span>
                  </li>
                  <li>
                    <span className="benefit-text">No obligation, no pressure consultation</span>
                  </li>
                </ul>
              </div>
              
              <button 
                onClick={redirectToCalendar} 
                className="cal-button primary schedule-button"
              >
                Schedule Your Meeting <FaArrowRight style={{ marginLeft: "10px" }} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleMeeting; 