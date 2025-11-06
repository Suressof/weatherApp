import type { WeatherForecastResponse } from '../types/weather';

const API_KEY = 'dc4d6e8f995e4fcea1e125814250611';
const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';

export async function fetchWeatherForecast(city: string, days = 3): Promise<WeatherForecastResponse> {
  const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${city}&days=${days}&aqi=no&alerts=no`);
  if (!response.ok) {
    throw new Error('City not found or API key invalid');
  }
  const data: WeatherForecastResponse = await response.json();
  return data;
}
