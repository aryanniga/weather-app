// src/components/LoadingOverlay.js
import React from 'react';

const LoadingOverlay = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <p className="loading-text">Getting weather data...</p>
      </div>
    </div>
  );
};

export default LoadingOverlay;