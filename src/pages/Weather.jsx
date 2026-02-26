import { useState, useEffect } from "react";
import axios from "axios";
import PageHeader from "../components/PageHeader";

function Weather() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchCity) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            searchCity,
          )}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`,
        );

        setWeather(response.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("City not found. Please try again.");
        } else {
          setError("Something went wrong. Please try later.");
        }
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [searchCity]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      setSearchCity(city.trim());
      setCity("");
    }
  };

  return (
    <div className="container">
      <PageHeader
        title="Weather App"
        subtitle="Get real-time weather information for any city worldwide."
        icon="🌤️"
        kicker="Live forecast"
      />

      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <div className="card border-0 p-2">
            <form onSubmit={handleSubmit} className="d-flex gap-2">
              <input
                type="text"
                className="form-control form-control-lg border-0 bg-transparent py-4 ps-4"
                placeholder="Synchronize with city metadata..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-primary px-5 fw-bold"
                disabled={loading}
              >
                {loading ? "SEARCHING..." : "PULL DATA"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {error && (
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="alert alert-danger bg-danger bg-opacity-10 border-danger border-opacity-20 text-danger text-center">
              {error}
            </div>
          </div>
        </div>
      )}

      {weather && !error && (
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card p-5 overflow-hidden position-relative">
              <div
                className="hero-glow"
                style={{
                  top: "-40%",
                  right: "-20%",
                  background:
                    "radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)",
                  opacity: "0.1",
                }}
              ></div>
              <div
                className="text-muted small text-uppercase fw-bold mb-4"
                style={{ letterSpacing: "3px" }}
              >
                Atmospheric Analysis
              </div>

              <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-4 mb-5">
                <div>
                  <h1 className="display-2 fw-bold mb-0 text-white">
                    {weather.name}
                  </h1>
                  <h3 className="text-gradient fw-bold h4">
                    {weather.sys?.country} — Sensor Node
                  </h3>
                </div>

                <div className="d-flex align-items-center p-4 rounded-5 bg-glass">
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                    alt="weather icon"
                    style={{
                      width: "120px",
                      height: "120px",
                      filter: "drop-shadow(0 0 15px var(--color-secondary))",
                    }}
                  />
                  <div className="ms-4">
                    <div className="display-2 fw-bold text-white mb-0">
                      {Math.round(weather.main.temp)}°C
                    </div>
                    <div className="text-capitalize text-secondary h5 mb-0 fw-bold">
                      {weather.weather[0].description}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row g-4 pt-4 border-top border-white border-opacity-5">
                <div className="col-md-4">
                  <div className="p-4 rounded-4 bg-glass h-100">
                    <small
                      className="text-white-50 d-block mb-2 text-uppercase fw-bold"
                      style={{ fontSize: "0.7rem" }}
                    >
                      Humidity Index
                    </small>
                    <div className="fw-bold h2 text-white mb-0">
                      {weather.main.humidity}
                      <span className="h5 text-white-50 ms-1">%</span>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="p-4 rounded-4 bg-glass h-100">
                    <small
                      className="text-white-50 d-block mb-2 text-uppercase fw-bold"
                      style={{ fontSize: "0.7rem" }}
                    >
                      Thermal Feel
                    </small>
                    <div className="fw-bold h2 text-white mb-0">
                      {Math.round(weather.main.feels_like)}
                      <span className="h5 text-white-50 ms-1">°C</span>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="p-4 rounded-4 bg-glass h-100">
                    <small
                      className="text-white-50 d-block mb-2 text-uppercase fw-bold"
                      style={{ fontSize: "0.7rem" }}
                    >
                      Wind Velocity
                    </small>
                    <div className="fw-bold h2 text-white mb-0">
                      {weather.wind.speed}
                      <span className="h5 text-white-50 ms-1">m/s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
