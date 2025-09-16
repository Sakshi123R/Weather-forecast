import React from "react";

function formatTemp(kelvin) {
  if (kelvin === null || kelvin === undefined) return "N/A";
  // convert Kelvin to Celsius with one decimal
  const c = kelvin - 273.15;
  return `${c.toFixed(1)} °C`;
}

function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>{data.city}</h2>
      <p className="desc">{data.description}</p>

      <div className="grid">
        <div className="row">
          <strong>Current</strong>
          <span>{formatTemp(data.temp)}</span>
        </div>

        <div className="row">
          <strong>Min</strong>
          <span>{formatTemp(data.tempMin)}</span>
        </div>

        <div className="row">
          <strong>Max</strong>
          <span>{formatTemp(data.tempMax)}</span>
        </div>

        <div className="row">
          <strong>Humidity</strong>
          <span>{data.humidity ?? "N/A"}%</span>
        </div>

        <div className="row">
          <strong>Wind</strong>
          <span>{data.windSpeed ?? "N/A"} m/s</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
