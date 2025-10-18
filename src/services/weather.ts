const API_KEY = import.meta.env.VITE_API_KEY;

export interface WeatherData {
  name: string;
  weather: { description: string; icon: string }[];
  main: { temp: number; humidity: number };
  [key: string]: any;
}

export async function fetchWeather(
  cityOrCoords: string | { lat: number; lon: number }
): Promise<WeatherData> {
  let url = "";

  if (typeof cityOrCoords === "string") {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${cityOrCoords}&appid=${API_KEY}&units=metric`;
  } else {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${cityOrCoords.lat}&lon=${cityOrCoords.lon}&appid=${API_KEY}&units=metric`;
  }

  const res = await fetch(url);
  const data = await res.json();

  if (data.cod !== 200) throw new Error(data.message || "City not found");

  return data;
}
