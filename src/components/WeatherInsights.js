// src/components/WeatherInsights.js
import React from 'react';
import { Sun, Wind } from 'lucide-react';

const WeatherInsights = ({ weather }) => {
  const uvIndex = Math.floor(Math.random() * 8) + 1;
  const airQuality = Math.floor(Math.random() * 50) + 25;

  const getUVLevel = (index) => {
    if (index <= 2) return { level: 'Low', color: 'green' };
    if (index <= 5) return { level: 'Moderate', color: 'yellow' };
    if (index <= 7) return { level: 'High', color: 'orange' };
    return { level: 'Very High', color: 'red' };
  };

  const getAQLevel = (aqi) => {
    if (aqi <= 50) return { level: 'Good', color: 'green' };
    if (aqi <= 100) return { level: 'Moderate', color: 'yellow' };
    return { level: 'Poor', color: 'red' };
  };

  const uvData = getUVLevel(uvIndex);
  const aqData = getAQLevel(airQuality);

  return (
    <div className="insights-grid">
      {/* UV Index Card */}
      <div className="insight-card">
        <div className="insight-header">
          <Sun className="insight-icon uv-icon" />
          <h4 className="insight-title">UV Index</h4>
        </div>
        <div className="insight-value">{uvIndex}</div>
        <div className="insight-label">{uvData.level}</div>
        <div className="progress-bar">
          <div 
            className="progress-fill uv-progress"
            style={{ width: `${(uvIndex / 10) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Air Quality Card */}
      <div className="insight-card">
        <div className="insight-header">
          <Wind className="insight-icon aq-icon" />
          <h4 className="insight-title">Air Quality</h4>
        </div>
        <div className="insight-value">{airQuality}</div>
        <div className="insight-label">{aqData.level}</div>
        <div className="progress-bar">
          <div 
            className="progress-fill aq-progress"
            style={{ width: `${(airQuality / 150) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Sunrise/Sunset Card */}
      <div className="insight-card sun-times-card">
        <div className="insight-header">
          <Sun className="insight-icon sun-icon" />
          <h4 className="insight-title">Sun Times</h4>
        </div>
        <div className="sun-times">
          <div className="sun-time-item">
            <span className="sun-time-label">Sunrise</span>
            <span className="sun-time-value">
              {new Date(weather.sys.sunrise * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
          <div className="sun-time-item">
            <span className="sun-time-label">Sunset</span>
            <span className="sun-time-value">
              {new Date(weather.sys.sunset * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherInsights;