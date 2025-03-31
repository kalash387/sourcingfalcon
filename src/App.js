import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/layout/Header';
import Hero from './components/home/Hero';
import WorldMap from './components/home/WorldMap';
import About from './components/about/About';
import Services from './components/services/Services';
import WhyChooseUs from './components/why-choose-us/WhyChooseUs';
import ScheduleMeeting from './components/schedule-meeting/ScheduleMeeting';
import Contact from './components/contact/Contact';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import CursorEffect from './components/effects/CursorEffect';
import './App.css';

function App() {
  // Apply smooth scrolling behavior
  useEffect(() => {
    // Add smooth scrolling to the document
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Initialize scroll animations
    const initScrollAnimations = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('scroll-animate-active');
            }
          });
        },
        { threshold: 0.15 }
      );

      // Target elements to animate on scroll
      document.querySelectorAll('.scroll-animate').forEach((el) => {
        observer.observe(el);
      });
    };
    
    // Load animation after a short delay to ensure DOM is fully loaded
    const timer = setTimeout(() => {
      initScrollAnimations();
    }, 200);
    
    return () => {
      clearTimeout(timer);
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        <div className="App">
          <Header />
          <CursorEffect />
          <main>
            <Hero />
            <WorldMap />
            <About />
            <Services />
            <WhyChooseUs />
            <ScheduleMeeting />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </AnimatePresence>
    </Router>
  );
}

export default App;
