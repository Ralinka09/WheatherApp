import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Spinner from './components/Spinner';
import ErrorMessage from './components/ErrorMessage';
import { fetchWeatherData } from './services/weatherApi';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching the weather.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Optional: load a default city on first render
  useEffect(() => {
    handleSearch('Sofia');
  }, []);

  return (
    <div className="app-container">
      <h1>Weather Forecast</h1>
      
      <SearchBar onSearch={handleSearch} />

      {loading && <Spinner />}
      
      {error && !loading && <ErrorMessage message={error} />}

      {!loading && !error && weatherData && (
        <>
          <CurrentWeather current={weatherData.current} location={weatherData.location} />
          <Forecast daily={weatherData.daily} />
        </>
      )}
    </div>
  );
}

export default App;
