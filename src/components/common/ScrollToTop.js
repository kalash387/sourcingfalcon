import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronUp } from 'react-icons/fa';
import './ScrollToTop.css';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Check scroll position and update button visibility
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Button animation variants
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring', 
        stiffness: 200, 
        damping: 20 
      }
    },
    exit: { 
      opacity: 0, 
      y: 20,
      transition: { 
        duration: 0.2 
      }
    },
    hover: {
      y: -5,
      boxShadow: '0 10px 25px rgba(37, 99, 235, 0.4)',
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 15 
      }
    },
    tap: { 
      scale: 0.9,
      boxShadow: '0 5px 15px rgba(37, 99, 235, 0.3)',
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          className="scroll-to-top-button"
          onClick={scrollToTop}
          initial="hidden"
          animate="visible"
          exit="exit"
          whileHover="hover"
          whileTap="tap"
          variants={buttonVariants}
          aria-label="Scroll to top"
        >
          <FaChevronUp className="scroll-icon" />
          <div className="scroll-ripple"></div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop; 