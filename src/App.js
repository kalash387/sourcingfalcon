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
  // Apply smooth scrolling behavior and set custom favicon
  useEffect(() => {
    // Add smooth scrolling to the document
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Create a custom favicon that matches our logo
    const setCustomFavicon = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');

      // Dark background
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(32, 32, 32, 0, 2 * Math.PI);
      ctx.fill();

      // Draw gear outer circle
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(32, 32, 22, 0, 2 * Math.PI);
      ctx.stroke();

      // Draw gear center
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(32, 32, 6, 0, 2 * Math.PI);
      ctx.fill();

      // Draw gear spokes
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      const drawSpoke = (angle) => {
        const startX = 32 + Math.cos(angle) * 8;
        const startY = 32 + Math.sin(angle) * 8;
        const endX = 32 + Math.cos(angle) * 18;
        const endY = 32 + Math.sin(angle) * 18;
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      };
      
      for (let i = 0; i < 8; i++) {
        drawSpoke((i * Math.PI) / 4);
      }

      // Draw falcon silhouette
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      
      // Top curve of falcon
      ctx.beginPath();
      ctx.moveTo(24, 24);
      ctx.quadraticCurveTo(32, 20, 40, 24);
      ctx.stroke();
      
      // Bottom curve of falcon
      ctx.beginPath();
      ctx.moveTo(20, 28);
      ctx.quadraticCurveTo(32, 38, 44, 28);
      ctx.stroke();
      
      // Beak or center line
      ctx.beginPath();
      ctx.moveTo(32, 38);
      ctx.lineTo(32, 44);
      ctx.stroke();
      
      // Bottom line
      ctx.beginPath();
      ctx.moveTo(26, 44);
      ctx.lineTo(38, 44);
      ctx.stroke();

      // Set the favicon
      const faviconLink = document.querySelector("link[rel*='icon']") || document.createElement('link');
      faviconLink.type = 'image/png';
      faviconLink.rel = 'shortcut icon';
      faviconLink.href = canvas.toDataURL('image/png');
      document.head.appendChild(faviconLink);
      
      // Also update apple touch icon
      const touchIconLink = document.querySelector("link[rel='apple-touch-icon']") || document.createElement('link');
      touchIconLink.rel = 'apple-touch-icon';
      touchIconLink.href = canvas.toDataURL('image/png');
      document.head.appendChild(touchIconLink);
    };
    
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
      setCustomFavicon();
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
