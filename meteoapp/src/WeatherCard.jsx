function WeatherCard({ weather }) {
  const getWeatherIcon = (main) => {
    const value = main.toLowerCase();

    if (value.includes("rain")) return "\uD83C\uDF27\uFE0F";
    if (value.includes("cloud")) return "\u2601\uFE0F";
    if (value.includes("snow")) return "\u2744\uFE0F";
    if (value.includes("thunder")) return "\u26C8\uFE0F";

    return "\u2600\uFE0F";
  };

  const description =
    weather.description.charAt(0).toUpperCase() + weather.description.slice(1);

  return (
    <div className="weather-card">
      <div className="weather-icon">{getWeatherIcon(weather.main)}</div>
      <h2>{weather.city}</h2>
      <p className="weather-description">{description}</p>
      <p className="weather-temperature">
        {weather.temperature}&deg;C
      </p>
      <p>Umidita: {weather.humidity}%</p>
      <p>Vento: {weather.wind} m/s</p>
    </div>
  );
}

export default WeatherCard;
