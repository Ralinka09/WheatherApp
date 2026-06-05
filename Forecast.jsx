import React from 'react';
import * as Icons from 'lucide-react';
import { getWeatherInfo } from '../services/weatherApi';

const Forecast = ({ daily }) => {
  if (!daily) return null;

  // Take next 5 days
  const indices = [1, 2, 3, 4, 5];

  const getDayName = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="forecast-container">
      <h2>5-Day Forecast</h2>
      <div className="forecast-grid">
        {indices.map(i => {
          const weatherInfo = getWeatherInfo(daily.weather_code[i]);
          const IconComponent = Icons[weatherInfo.icon] || Icons.HelpCircle;

          return (
            <div key={daily.time[i]} className="glass-card forecast-card">
              <span className="forecast-date">{getDayName(daily.time[i])}</span>
              <IconComponent className="forecast-icon" size={40} />
              <div className="forecast-temps">
                <span className="temp-max">{Math.round(daily.temperature_2m_max[i])}°</span>
                <span className="temp-min">{Math.round(daily.temperature_2m_min[i])}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;
