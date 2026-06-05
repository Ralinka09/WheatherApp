// Map Open-Meteo WMO weather codes to icons/descriptions
const weatherCodeMap = {
  0: { desc: 'Clear sky', icon: 'Sun' },
  1: { desc: 'Mainly clear', icon: 'Sun' },
  2: { desc: 'Partly cloudy', icon: 'CloudSun' },
  3: { desc: 'Overcast', icon: 'Cloud' },
  45: { desc: 'Fog', icon: 'CloudFog' },
  48: { desc: 'Depositing rime fog', icon: 'CloudFog' },
  51: { desc: 'Light drizzle', icon: 'CloudDrizzle' },
  53: { desc: 'Moderate drizzle', icon: 'CloudDrizzle' },
  55: { desc: 'Dense drizzle', icon: 'CloudDrizzle' },
  56: { desc: 'Light freezing drizzle', icon: 'CloudDrizzle' },
  57: { desc: 'Dense freezing drizzle', icon: 'CloudDrizzle' },
  61: { desc: 'Slight rain', icon: 'CloudRain' },
  63: { desc: 'Moderate rain', icon: 'CloudRain' },
  65: { desc: 'Heavy rain', icon: 'CloudRain' },
  66: { desc: 'Light freezing rain', icon: 'CloudRain' },
  67: { desc: 'Heavy freezing rain', icon: 'CloudRain' },
  71: { desc: 'Slight snow fall', icon: 'CloudSnow' },
  73: { desc: 'Moderate snow fall', icon: 'CloudSnow' },
  75: { desc: 'Heavy snow fall', icon: 'CloudSnow' },
  77: { desc: 'Snow grains', icon: 'CloudSnow' },
  80: { desc: 'Slight rain showers', icon: 'CloudRain' },
  81: { desc: 'Moderate rain showers', icon: 'CloudRain' },
  82: { desc: 'Violent rain showers', icon: 'CloudLightning' },
  85: { desc: 'Slight snow showers', icon: 'CloudSnow' },
  86: { desc: 'Heavy snow showers', icon: 'CloudSnow' },
  95: { desc: 'Thunderstorm', icon: 'CloudLightning' },
  96: { desc: 'Thunderstorm with slight hail', icon: 'CloudLightning' },
  99: { desc: 'Thunderstorm with heavy hail', icon: 'CloudLightning' },
};

export const getWeatherInfo = (code) => {
  return weatherCodeMap[code] || { desc: 'Unknown', icon: 'HelpCircle' };
};

export const fetchWeatherData = async (cityName) => {
  try {
    // 1. Get coordinates for the city
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`);
    if (!geoRes.ok) throw new Error('Network response was not ok for geocoding');
    
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found. Please check the spelling and try again.');
    }
    
    const { latitude, longitude, name, country } = geoData.results[0];
    
    // 2. Get weather data using coordinates
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`);
    
    if (!weatherRes.ok) throw new Error('Network response was not ok for weather data');
    const weatherData = await weatherRes.json();
    
    return {
      location: `${name}, ${country}`,
      current: weatherData.current,
      daily: weatherData.daily
    };
  } catch (error) {
    throw error;
  }
};
