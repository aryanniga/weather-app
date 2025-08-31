// src/components/AnimatedBackground.js
import React from 'react';

const AnimatedBackground = () => {
  return (
    <>
      {/* Animated background elements */}
      <div className="bg-elements">
        <div className="bg-element-1"></div>
        <div className="bg-element-2"></div>
      </div>

      {/* Animated particles */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            <div className="particle-dot"></div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AnimatedBackground;