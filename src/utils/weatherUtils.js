// src/utils/weatherUtils.js
import { Sun, Moon, Cloud, CloudRain, Zap, CloudSnow } from 'lucide-react';

export const getWeatherIcon = (main, icon) => {
  const iconMap = {
    'Clear': icon?.includes('n') ? Moon : Sun,
    'Clouds': Cloud,
    'Rain': CloudRain,
    'Drizzle': CloudRain,
    'Thunderstorm': Zap,
    'Snow': CloudSnow,
    'Mist': Cloud,
    'Fog': Cloud,
    'Haze': Cloud
  };
  return iconMap[main] || Sun;
};

export const getBackgroundGradient = (weather) => {
  if (!weather) return 'bg-default';
  
  const main = weather.weather[0].main.toLowerCase();
  const isNight = weather.weather[0].icon?.includes('n');
  
  if (isNight) {
    return 'bg-clear-night';
  }
  
  switch (main) {
    case 'clear':
      return 'bg-clear-day';
    case 'clouds':
      return 'bg-clouds';
    case 'rain':
    case 'drizzle':
      return 'bg-rain';
    case 'thunderstorm':
      return 'bg-thunderstorm';
    case 'snow':
      return 'bg-snow';
    default:
      return 'bg-default';
  }
};

export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', { weekday: 'short' });
};

export const kelvinToCelsius = (kelvin) => {
  return Math.round(kelvin - 273.15);
};

export const formatWindDirection = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

// ADD THESE MISSING FUNCTIONS:
export const formatTemperature = (temp) => {
  return `${Math.round(temp)}°C`;
};

export const formatDate = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
};

export const getUvIndexLevel = (uvIndex) => {
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  if (uvIndex <= 10) return 'Very High';
  return 'Extreme';
};

export const someFunction = () => {
  return "Some function result";
};