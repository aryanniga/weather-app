// src/components/FloatingLocationButton.js
import React from 'react';
import { MapPin } from 'lucide-react';

const FloatingLocationButton = ({ onClick }) => {
  return (
    <button 
      className="floating-location-btn"
      onClick={onClick}
      title="Get weather for your location"
    >
      <MapPin className="floating-btn-icon" />
    </button>
  );
};

export default FloatingLocationButton;