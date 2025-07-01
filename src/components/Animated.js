import React, { useEffect, useState } from 'react';
import './animated.css'; // We'll create this next

const Animated = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Hi, I'm Bezawit, a Web Developer";
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation
    setIsVisible(true);
    
    // Typewriter effect
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 100); // Adjust typing speed here

    return () => clearInterval(typing);
  }, []);

  return (
    <div className={`intro-container ${isVisible ? 'visible' : ''}`}>
      <div className="intro-text">
        <h1>{displayText}</h1>
        <div className="animated-cursor">|</div>
      </div>
      <div className="animated-dots">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="dot" style={{ animationDelay: `${0.5 + i * 0.2}s` }} />
        ))}
      </div>
    </div>
  );
};

export default Animated;