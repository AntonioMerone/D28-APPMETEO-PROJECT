import { useState } from "react";
import "./App.css";
import WeatherCard from "./WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = "81148baa6d9a7c1f5a5aa8ce88d1f15e";

  const handleSearch = async (event) => {
    event.preventDefault();

    const cityName = city.trim();

    if (!cityName) {
      setError("Scrivi una città prima di cercare.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric&lang=en`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError("Citta non trovata.");
        return;
      }

      // Salvo solo i dati utili alla card.
      setWeather({
        city: data.name,
        description: data.weather[0].description,
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
        main: data.weather[0].main,
      });
    } catch (error) {
      console.error(error);
      setError("Errore nel recupero del meteo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="app-box">
        <h1 className="title">Weather App</h1>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Scrivi una città"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
          <button type="submit">Cerca</button>
        </form>

        {loading && <p className="message">Caricamento...</p>}
        {error && <p className="message error-message">{error}</p>}

        {!weather && !loading && !error && (
          <div className="empty-card">
            Cerca una città per utilizzare il meteo.
          </div>
        )}

        {weather && !loading && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
}

export default App;
