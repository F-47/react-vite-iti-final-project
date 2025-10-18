import type { WeatherData } from "../services/weather";

interface WeatherCardProps {
  weather: WeatherData;
}

export default function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg flex flex-col items-center transition">
      <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-100">
        {weather.name}
      </h2>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
        className="mb-2"
      />
      <p className="text-3xl font-bold mb-1 text-gray-900 dark:text-gray-100">
        {weather.main.temp}°C
      </p>
      <p className="capitalize text-gray-700 dark:text-gray-300 mb-1">
        {weather.weather[0].description}
      </p>
      <p className="text-gray-600 dark:text-gray-400">
        Humidity: {weather.main.humidity}%
      </p>
    </div>
  );
}
