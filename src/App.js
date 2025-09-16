import React, { useState, useEffect, useCallback, useMemo } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorBox from "./components/ErrorBox";
import { fetchCurrentWeatherByCity } from "./services/weatherService";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");            // input value
  const [location, setLocation] = useState(null);    // last submitted location string
  const [weather, setWeather] = useState(null);      // fetched weather object
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Memoize derived display data to avoid recomputing on unrelated renders
  const displayData = useMemo(() => {
    if (!weather) return null;
    // safe mapping with optional chaining
    return {
      city: weather.name || "Unknown location",
      description: weather.weather?.[0]?.description || "N/A",
      temp: weather.main?.temp ?? null,
      tempMin: weather.main?.temp_min ?? null,
      tempMax: weather.main?.temp_max ?? null,
      humidity: weather.main?.humidity ?? null,
      windSpeed: weather.wind?.speed ?? null,
    };
  }, [weather]);

  // useCallback to avoid re-creating on each render — passed to child
  const onSearchSubmit = useCallback((city) => {
    setLocation(city);
  }, []);

  // fetch weather whenever location changes (useEffect)
  useEffect(() => {
    if (!location) return;

    let cancelled = false;
    async function getWeather() {
      setLoading(true);
      setError(null);
      setWeather(null);
      try {
        const data = await fetchCurrentWeatherByCity(location);
        if (!cancelled) setWeather(data);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to fetch weather");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    getWeather();

    return () => {
      cancelled = true; // prevent state updates after unmount
    };
  }, [location]);

  return (
    <div className="app-container">
      <h1 className="title">ForcastInsights — Weather App</h1>

      <SearchBar
        query={query}
        setQuery={setQuery}
        onSubmit={onSearchSubmit}
        placeholder="Enter city name (e.g., London, Mumbai)"
      />

      {loading && <p className="info">Loading weather for "{location}"...</p>}

      {error && <ErrorBox message={error} />}

      {!loading && !error && displayData && (
        <WeatherCard data={displayData} />
      )}

      {!loading && !error && !displayData && (
        <p className="info">Search for a city to see current weather.</p>
      )}
    </div>
  );
}

export default App;
