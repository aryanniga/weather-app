// src/components/ForecastCard.js
import React from 'react';
import { getWeatherIcon, formatTime } from '../utils/weatherUtils';

const ForecastCard = ({ forecast, selectedDay, setSelectedDay }) => {
  return (
    <div className="forecast-container">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecast.list.map((day, index) => {
          const DayIcon = getWeatherIcon(day.weather[0].main, day.weather[0].icon);
          const isSelected = selectedDay === index;
          
          return (
            <div
              key={index}
              onClick={() => setSelectedDay(index)}
              className={`forecast-day-card ${isSelected ? 'forecast-day-selected' : ''}`}
            >
              <div className="forecast-day-label">
                {index === 0 ? 'Today' : formatTime(day.dt)}
              </div>
              <DayIcon className="forecast-day-icon" />
              <div className="forecast-day-temp">
                {Math.round(day.main.temp)}°
              </div>
              <div className="forecast-day-condition">
                {day.weather[0].main}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;