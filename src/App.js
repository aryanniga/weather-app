// src/App.js
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import WeatherInsights from './components/WeatherInsights';
import LoadingOverlay from './components/LoadingOverlay';
import ErrorMessage from './components/ErrorMessage';
import FloatingLocationButton from './components/FloatingLocationButton';
import AnimatedBackground from './components/AnimatedBackground';
import { getBackgroundGradient } from './utils/weatherUtils';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(0);

  const apiKey = process.env.REACT_APP_WEATHER_API_KEY;

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchWeather = useCallback(async (searchCity = city) => {
    if (!searchCity.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Current weather API call
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=metric`;
      const weatherResponse = await fetch(weatherUrl);
      const weatherData = await weatherResponse.json();

      if (weatherData.cod === 200) {
        setWeather(weatherData);
        
        // Fetch 5-day forecast
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${searchCity}&appid=${apiKey}&units=metric`;
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();
        
        // Process forecast data to get daily forecasts
        const dailyForecast = [];
        const processedDates = new Set();
        
        forecastData.list.forEach(item => {
          const date = new Date(item.dt * 1000).toDateString();
          if (!processedDates.has(date) && dailyForecast.length < 5) {
            dailyForecast.push(item);
            processedDates.add(date);
          }
        });
        
        setForecast({ list: dailyForecast });
        setError('');
      } else {
        setWeather(null);
        setForecast(null);
        setError('City not found! Please try again.');
      }
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError('Something went wrong! Please check your connection.');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, [apiKey, city]);

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError('');
    
    try {
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      const response = await fetch(weatherUrl);
      const data = await response.json();
      
      if (data.cod === 200) {
        setWeather(data);
        setCity(data.name);
        
        // Fetch forecast for coordinates
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();
        
        const dailyForecast = [];
        const processedDates = new Set();
        
        forecastData.list.forEach(item => {
          const date = new Date(item.dt * 1000).toDateString();
          if (!processedDates.has(date) && dailyForecast.length < 5) {
            dailyForecast.push(item);
            processedDates.add(date);
          }
        });
        
        setForecast({ list: dailyForecast });
      }
    } catch (err) {
      setError('Failed to get weather for your location');
    } finally {
      setLoading(false);
    }
  }, [apiKey]);

  // Load default city weather on mount
  useEffect(() => {
    fetchWeather('London');
  }, [fetchWeather]);

  const handleLocationClick = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        () => setError('Location access denied')
      );
    } else {
      setError('Geolocation is not supported by this browser');
    }
  }, [fetchWeatherByCoords]);

  return (
    <div className={`app-container ${getBackgroundGradient(weather)}`}>
      <AnimatedBackground />
      
      <div className="app-content">
        <Header currentTime={currentTime} />
        
        <SearchBar 
          city={city}
          setCity={setCity}
          onSearch={fetchWeather}
          loading={loading}
        />

        <ErrorMessage error={error} />

        {weather && !loading && (
          <div className="weather-content">
            <WeatherCard weather={weather} />
            
            {forecast && (
              <ForecastCard 
                forecast={forecast}
                selectedDay={selectedDay}
                setSelectedDay={setSelectedDay}
              />
            )}
            
            <WeatherInsights weather={weather} />
          </div>
        )}
      </div>

      <FloatingLocationButton onClick={handleLocationClick} />
      <LoadingOverlay loading={loading} />
    </div>
  );
}

export default App;