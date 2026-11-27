import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('Paris');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric&lang=fr`
      );
      
      if (!response.ok) {
        if (response.status === 404) throw new Error('Ville introuvable');
        if (response.status === 401) throw new Error('Clé API invalide ou non activée');
        throw new Error('Erreur lors de la récupération des données');
      }
      
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Paris');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div className="app-container">
      <h1>Météo en temps réel</h1>
      
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Entrez une ville (ex: Paris, London...)"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Chargement...' : 'Rechercher'}
        </button>
      </form>
      {error && <p className="error">❌ {error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          

<p className="local-time">
  🕒 Heure locale : {new Date((weather.dt + weather.timezone) * 1000).toLocaleTimeString('fr-FR', { timeZone: 'UTC', hour: '2-digit', minute: '2-digit' })}
</p>		
          <div className="weather-main">
            <img 
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt={weather.weather[0].description}
              className="weather-icon"
            />
            <div className="temp-block">
              <span className="temperature">{Math.round(weather.main.temp)}°C</span>
              <p className="description">
                {weather.weather[0].description.charAt(0).toUpperCase() + weather.weather[0].description.slice(1)}
              </p>
            </div>
          </div>

          <div className="details">
            <div className="detail-item">
              <span className="label">Ressenti</span>
              <span className="value">{Math.round(weather.main.feels_like)}°C</span>
            </div>
            <div className="detail-item">
              <span className="label">Humidité</span>
              <span className="value">{weather.main.humidity}%</span>
            </div>
            <div className="detail-item">
              <span className="label">Vent</span>
              <span className="value">{Math.round(weather.wind.speed * 3.6)} km/h</span>
            </div>
            <div className="detail-item">
              <span className="label">Pression</span>
              <span className="value">{weather.main.pressure} hPa</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
