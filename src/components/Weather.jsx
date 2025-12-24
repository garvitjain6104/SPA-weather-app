import { useState } from 'react';
import axios from 'axios';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => setCity(e.target.value);
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') fetchWeather();
  };

  // 1. HELPER: Convert numeric WMO codes to human text
  const getWeatherStatus = (code) => {
    if (code === 0) return 'Clear Sky ☀️';
    if (code === 1 || code === 2 || code === 3) return 'Partly Cloudy ⛅';
    if (code >= 45 && code <= 48) return 'Foggy 🌫️';
    if (code >= 51 && code <= 67) return 'Rain 🌧️';
    if (code >= 71 && code <= 77) return 'Snow ❄️';
    if (code >= 95) return 'Thunderstorm ⛈️';
    return 'Overcast ☁️';
  };

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');

    try {
      // Step A: Geocoding
      const geoResponse = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
      );

      if (!geoResponse.data.results) throw new Error('City not found');
      const { latitude, longitude, name, country } = geoResponse.data.results[0];

      // Step B: Enhanced Weather Fetch (Added: humidity, apparent_temp, weathercode)
      const weatherResponse = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,apparent_temperature`
      );

      const current = weatherResponse.data.current_weather;
      // Note: Open-Meteo hourly data is an array. We pick the current hour's index.
      const currentHourIndex = new Date().getHours(); 
      const hourly = weatherResponse.data.hourly;

      setWeather({
        name: name,
        country: country,
        temp: Math.round(current.temperature),
        wind: current.windspeed,
        status: getWeatherStatus(current.weathercode),
        humidity: hourly.relativehumidity_2m[currentHourIndex],
        feelsLike: Math.round(hourly.apparent_temperature[currentHourIndex])
      });

    } catch (err) {
      setError(err.message === 'City not found' ? 'City not found.' : 'Connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container weather-container">
      <div className="glass-card">
        <h2>Global Forecast</h2>
        
        <div className="input-group">
          <input 
            type="text" 
            placeholder="Enter city (e.g. Tokyo)" 
            value={city}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown} 
            autoFocus 
            className="search-input"
          />
          <button onClick={fetchWeather} disabled={loading} className="btn-primary">
            {loading ? '...' : 'Search'}
          </button>
        </div>

        {error && <p className="error-msg">{error}</p>}

        {weather && (
          <div className="weather-result fade-in">
            <div className="header-section">
              <div className="location-badge">{weather.name}, {weather.country}</div>
              <div className="status-badge">{weather.status}</div>
            </div>
            
            <h1 className="temp-display">{weather.temp}°</h1>

            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Feels Like</span>
                <span className="stat-value">{weather.feelsLike}°</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Humidity</span>
                <span className="stat-value">{weather.humidity}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Wind</span>
                <span className="stat-value">{weather.wind} <span style={{fontSize:'0.8rem'}}>km/h</span></span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;