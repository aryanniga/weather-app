// src/components/WeatherCard.js
import React from 'react';
import { MapPin, Wind, Droplets, Thermometer, Eye } from 'lucide-react';
import { getWeatherIcon } from '../utils/weatherUtils';

const WeatherCard = ({ weather }) => {
  const WeatherIcon = getWeatherIcon(weather.weather[0].main, weather.weather[0].icon);

  return (
    <div className="weather-card-container">
      <div className="weather-card-grid">
        {/* Left side - Main weather info */}
        <div className="weather-main-info">
          <div className="weather-location">
            <MapPin className="location-icon" />
            <h2 className="location-text">
              {weather.name}, {weather.sys.country}
            </h2>
          </div>
          
          <div className="weather-temp-section">
            <WeatherIcon className="weather-icon-large" />
            <div className="temp-info">
              <div className="current-temp">
                {Math.round(weather.main.temp)}°
              </div>
              <div className="weather-description">
                {weather.weather[0].description}
              </div>
            </div>
          </div>
          
          <div className="feels-like">
            Feels like {Math.round(weather.main.feels_like)}°C
          </div>
        </div>

        {/* Right side - Weather details */}
        <div className="weather-details-grid">
          <div className="detail-card">
            <Wind className="detail-icon" />
            <div className="detail-label">Wind Speed</div>
            <div className="detail-value">{weather.wind.speed} m/s</div>
          </div>
          
          <div className="detail-card">
            <Droplets className="detail-icon" />
            <div className="detail-label">Humidity</div>
            <div className="detail-value">{weather.main.humidity}%</div>
          </div>
          
          <div className="detail-card">
            <Thermometer className="detail-icon" />
            <div className="detail-label">Pressure</div>
            <div className="detail-value">{weather.main.pressure} hPa</div>
          </div>
          
          <div className="detail-card">
            <Eye className="detail-icon" />
            <div className="detail-label">Visibility</div>
            <div className="detail-value">{(weather.visibility / 1000).toFixed(1)} km</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;