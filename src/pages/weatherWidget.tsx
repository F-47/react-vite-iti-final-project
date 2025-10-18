"use client";
import React, { useState } from "react";
import { fetchWeather, type WeatherData } from "../services/weather";
import WeatherCard from "../components/WeatherCard";

export default function WeatherWidget() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err: any) {
      setError(err.message || "Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">Weather App</h1>
      <form onSubmit={handleSubmit} className="w-full flex gap-3 mb-8">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="flex-1 p-3 border border-gray-300 rounded-lg bg-white"
        />
        <button
          type="submit"
          disabled={!city}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
        >
          Search
        </button>
      </form>

      {loading && (
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Fetching weather...
        </p>
      )}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {weather && !loading && <WeatherCard weather={weather} />}
    </div>
  );
}
