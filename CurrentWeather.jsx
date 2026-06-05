import React from 'react';
import * as Icons from 'lucide-react';
import { getWeatherInfo } from '../services/weatherApi';

const CurrentWeather = ({ current, location }) => {
  if (!current) return null;

  const { temperature_2m, relative_humidity_2m, wind_speed_10m, weather_code } = current;
  const weatherInfo = getWeatherInfo(weather_code);
  const IconComponent = Icons[weatherInfo.icon] || Icons.HelpCircle;

  return (
    <div className="glass-card current-weather">
      <h2 className="city-name">{location}</h2>
      <p className="weather-desc">{weatherInfo.desc}</p>
      
      <div className="weather-main">
        <IconComponent className="weather-icon-large" />
        <span className="temperature">{Math.round(temperature_2m)}°C</span>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <Icons.Droplets className="detail-icon" size={24} />
          <span className="detail-value">{relative_humidity_2m}%</span>
          <span className="detail-label">Humidity</span>
        </div>
        <div className="detail-item">
          <Icons.Wind className="detail-icon" size={24} />
          <span className="detail-value">{wind_speed_10m} km/h</span>
          <span className="detail-label">Wind Speed</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
