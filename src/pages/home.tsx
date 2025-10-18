"use client";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchWeather, type WeatherData } from "../services/weather";
import WeatherCard from "../components/WeatherCard";

export default function HomePage() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) return;
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await fetchWeather({ lat: latitude, lon: longitude });
          setWeather(data);
        } catch (err: any) {
          setError(err.message || "Error fetching weather");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied");
        setLoading(false);
      }
    );
  }, []);

  const cards = [
    { name: "Users", href: "/users" },
    { name: "Notes", href: "/notes" },
    { name: "Analytics", href: "/simple-analytics" },
  ];

  return (
    <div className="space-y-5 p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard Apps</h1>

      {cards.map((card) => (
        <div
          key={card.name}
          className="p-6 rounded-2xl shadow hover:shadow-lg transition bg-white flex justify-between items-center"
        >
          <h2 className="text-2xl font-semibold">{card.name}</h2>
          <Link
            to={card.href}
            className="text-blue-500 hover:underline font-medium"
          >
            View
          </Link>
        </div>
      ))}

      <div className="p-6 rounded-2xl shadow hover:shadow-lg transition flex flex-col bg-white ">
        <h2 className="text-2xl font-semibold mb-4">Current Weather</h2>
        {loading ? (
          <span className="text-gray-600">Detecting weather...</span>
        ) : error ? (
          <span className="text-red-500">{error}</span>
        ) : weather ? (
          <WeatherCard weather={weather} />
        ) : (
          <span className="text-gray-600">Weather not available</span>
        )}
      </div>
    </div>
  );
}
