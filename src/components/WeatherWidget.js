import React from 'react';
import { useLazyLoad } from '../hooks/useLazyLoad';
import '../styles/Widget.css';

/**
 * Weather Widget Component
 * Displays mock weather data with lazy loading
 */
const WeatherWidget = ({ isDragging }) => {
  const ref = React.useRef(null);
  const isVisible = useLazyLoad(ref);
  const [weatherData, setWeatherData] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    if (!isVisible || weatherData) return;

    setIsLoading(true);
    // Simulate API call
    const timer = setTimeout(() => {
      setWeatherData({
        temp: 72,
        condition: 'Partly Cloudy',
        humidity: 65,
        windSpeed: 12,
        location: 'San Francisco, CA'
      });
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isVisible, weatherData]);

  return (
    <div
      ref={ref}
      className={`widget weather-widget ${isDragging ? 'dragging' : ''}`}
      role="region"
      aria-label="Weather Widget"
    >
      <div className="widget-header">
        <h2>Weather</h2>
        <span aria-hidden="true">🌤️</span>
      </div>
      
      {isLoading ? (
        <div className="widget-loading" role="status" aria-live="polite">
          Loading weather data...
        </div>
      ) : weatherData ? (
        <div className="widget-content">
          <p className="location">{weatherData.location}</p>
          <div className="temp-display" aria-label={`Temperature: ${weatherData.temp} degrees`}>
            <span className="temp">{weatherData.temp}°F</span>
          </div>
          <p className="condition">{weatherData.condition}</p>
          <div className="weather-details">
            <div className="detail">
              <span className="label">Humidity:</span>
              <span className="value" aria-label={`Humidity: ${weatherData.humidity} percent`}>
                {weatherData.humidity}%
              </span>
            </div>
            <div className="detail">
              <span className="label">Wind:</span>
              <span className="value" aria-label={`Wind speed: ${weatherData.windSpeed} mph`}>
                {weatherData.windSpeed} mph
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="widget-placeholder">No weather data available</div>
      )}
    </div>
  );
};

export default WeatherWidget;
