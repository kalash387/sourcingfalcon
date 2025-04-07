import React, { useEffect, useMemo } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const controls = useAnimation();
  const backgroundControls = useAnimation();
  
  // Drastically reduce the number of grid lines - just enough to create visual interest
  const gridLines = useMemo(() => {
    const lines = [];
    const spacing = 200; // Wider spacing
    
    // Much fewer lines for better performance
    for (let i = 0; i < 4; i++) {
      lines.push({
        type: 'horizontal',
        position: i * spacing,
      });
    }
    
    for (let i = 0; i < 5; i++) {
      lines.push({
        type: 'vertical',
        position: i * spacing,
      });
    }
    
    return lines;
  }, []);
  
  // Significantly fewer connection nodes
  const connectionNodes = useMemo(() => {
    return Array.from({ length: 4 }).map(() => {
      const size = Math.random() * 4 + 2;
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const duration = 20;
      const movement = Math.random() * 100 - 50;
      
      return {
        size,
        startX,
        startY,
        duration,
        movement
      };
    });
  }, []);
  
  useEffect(() => {
    // Quick animation sequence with a 1-second background reveal
    const animateSequence = async () => {
      // Start background animation immediately
      backgroundControls.start({
        opacity: [0, 1],
        scale: [1.05, 1],
        filter: ["blur(5px)", "blur(0px)"],
        transition: { duration: 1, ease: "easeOut" }
      });
      
      // Delay content animation by just a bit to let background start
      setTimeout(() => {
        controls.start("visible");
      }, 300); // Shorter delay for faster animations
    };
    
    animateSequence();
  }, [controls, backgroundControls]);

  // Quick animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.05,
        when: "beforeChildren"
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20,
        duration: 0.4
      }
    }
  };

  const titleVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 15,
        duration: 0.5
      }
    }
  };
  
  const gradientTextVariants = {
    hidden: { 
      opacity: 0,
      backgroundPosition: "0% 50%",
    },
    visible: {
      opacity: 1,
      backgroundPosition: "100% 50%",
      transition: { 
        duration: 0.5, 
        ease: "easeOut"
      }
    }
  };
  
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 300,
        damping: 15,
        duration: 0.4
      } 
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 8px 20px rgba(59, 130, 246, 0.5)",
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.97 }
  };

  return (
    <section className="hero-section" id="home">
      {/* Animated background with quick fade in */}
      <motion.div 
        className="hero-gradient-bg"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={backgroundControls}
      ></motion.div>
      
      {/* Quick fade in grid lines */}
      <div className="grid-background">
        {gridLines.map((line, index) => (
          <motion.div
            key={`grid-line-${index}`}
            className={`grid-line ${line.type}`}
            style={{
              [line.type === 'horizontal' ? 'top' : 'left']: `${line.position}px`,
            }}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 0.05
            }}
            transition={{ 
              duration: 0.4,
              delay: index * 0.01 // Faster stagger
            }}
          />
        ))}
      </div>
      
      {/* Connection nodes with quick animation */}
      <div className="tech-connections">
        {connectionNodes.map((node, index) => (
          <motion.div
            key={`connection-${index}`}
            className="connection-node"
            style={{
              width: node.size,
              height: node.size,
              left: `${node.startX}%`,
              top: `${node.startY}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: 0.7,
              scale: 1,
              x: [0, node.movement],
              y: [0, node.movement]
            }}
            transition={{
              opacity: { duration: 0.3, delay: 0.1 + index * 0.05 },
              scale: { duration: 0.3, delay: 0.1 + index * 0.05 },
              x: { duration: node.duration, repeat: Infinity, repeatType: "reverse" },
              y: { duration: node.duration * 1.2, repeat: Infinity, repeatType: "reverse" }
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.span
            className="hero-badge"
            variants={itemVariants}
          >
            Simplify your sourcing, Amplify your savings!
          </motion.span>

          <motion.h1
            className="hero-title"
            variants={titleVariants}
          >
            Your Strategic Partner <br />
            <motion.span 
              className="text-gradient"
              variants={gradientTextVariants}
            >
              For Machining Parts
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            variants={itemVariants}
          >
            Connecting you with trusted suppliers in India, Vietnam, and China.
            Get quality machining parts at competitive prices.
          </motion.p>

          <motion.div
            className="hero-buttons"
            variants={itemVariants}
          >
            <motion.a 
              href="#contact" 
              className="hero-button primary"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Get a Free Quote <FaArrowRight />
              <motion.div className="button-shine" />
            </motion.a>
            
            <motion.a 
              href="#services" 
              className="hero-button secondary"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Our Services
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Accent lights with quick fade in */}
      <motion.div 
        className="accent-light accent-light-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 0.5 }}
      ></motion.div>
      
      <motion.div 
        className="accent-light accent-light-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 0.5, delay: 0.05 }}
      ></motion.div>
    </section>
  );
};

export default Hero; 