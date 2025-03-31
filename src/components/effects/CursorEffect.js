import React, { useState, useEffect, useRef } from 'react';
import './CursorEffect.css';

const CursorEffect = () => {
  const cursorDotRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Simple mouse tracking
  useEffect(() => {
    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      if (cursorDotRef.current) {
        // Simple direct style application - no transforms that could cause issues
        cursorDotRef.current.style.left = `${clientX}px`;
        cursorDotRef.current.style.top = `${clientY}px`;
      }
      setMousePosition({ x: clientX, y: clientY });
    };

    document.addEventListener('mousemove', onMouseMove);
    
    // Apply the custom cursor class
    document.body.classList.add('custom-cursor');

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.body.classList.remove('custom-cursor');
    };
  }, []);

  // Hide custom cursor on mobile/tablet
  if (typeof window !== 'undefined' && window.innerWidth <= 768) {
    return null;
  }

  return (
    <div 
      ref={cursorDotRef}
      className="cursor-dot"
      style={{ left: mousePosition.x, top: mousePosition.y }}
    />
  );
};

export default CursorEffect; 