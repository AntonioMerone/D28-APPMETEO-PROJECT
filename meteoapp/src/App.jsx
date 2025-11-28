import { useState } from "react";
import "./App.css";
import mondo from "./assets/mondo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Container,
  Form,
  Button,
  Card,
  Spinner,
  Alert,
  Image,
} from "react-bootstrap";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "81148baa6d9a7c1f5a5aa8ce88d1f15e";

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;

    if (!API_KEY) {
      setError("problema con APIKEY");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${trimmed}&appid=${API_KEY}&units=metric&lang=it`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.cod !== 200) {
          setError(data.message || "Errore nel recupero del meteo");
          setLoading(false);
          return;
        }

        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Si è verificato un errore");
        setLoading(false);
      });
  };

  return (
    <Container
      className="py-5"
      style={{
        backgroundImage: `url(${mondo})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundColor: "var(--bs-secondary)",
        minHeight: "100vh",
      }}
    >
      <h1 className="text-center mb-4 text-white">Meteo App.com</h1>

      <Form
        onSubmit={handleSubmit}
        className="mx-auto mb-4"
        style={{ maxWidth: "400px" }}
      >
        <Form.Group>
          <Form.Label className="text-white fw-bold">
            Cerca una città
          </Form.Label>
          <Form.Control
            type="text"
            placeholder="Es. Napoli, Milano, città laggiù"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mb-2"
          />
        </Form.Group>
        <Button type="submit" variant="primary" className="w-100">
          Cerca
        </Button>
      </Form>
      {/* parte tre con loading  */}

      {loading && (
        <div className="text-center">
          <Spinner animation="border" role="status" />
        </div>
      )}

      {error && !loading && (
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      )}

      {weather && !loading && (
        <div className="mx-auto" style={{ maxWidth: "400px" }}>
          <Card className="text-center">
            <Card.Body classname="bg-dark text-white">
              <Card.Title>
                {weather.name}, {weather.sys.country}
              </Card.Title>
              <Card.Text className="text-capitalize">
                {weather.weather[0].description}
              </Card.Text>
              <div>
                <Image
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  rounded
                />
              </div>
              <p className="card-text mb-1">
                Temperatura: <strong>{Math.round(weather.main.temp)}°C</strong>
              </p>
              <p className="card-text mb-1">
                Percepita: {Math.round(weather.main.feels_like)}°C
              </p>
              <p className="card-text mb-1">
                Umidità: {weather.main.humidity}%
              </p>
            </Card.Body>
          </Card>
        </div>
      )}
    </Container>
  );
}

export default App;
