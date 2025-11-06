import React, { useState, useEffect } from 'react';
import { fetchWeatherForecast } from '../api/weatherApi';
import type { ForecastHour } from '../types/weather';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

export const WeatherChartWithDateRange: React.FC = () => {
  const [city, setCity] = useState('');
  const [data, setData] = useState<ForecastHour[]>([]);
  const [error, setError] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const handleSearch = async () => {
    try {
      const forecastData = await fetchWeatherForecast(city, 10);

      if (!forecastData?.forecast?.forecastday) {
        throw new Error('Forecast data not available');
      }

      // Объединяем все часы за 10 дней
      let allHours: ForecastHour[] = [];
      forecastData.forecast.forecastday.forEach(day => {
        allHours = [...allHours, ...day.hour];
      });
      const hours = forecastData.forecast.forecastday[0].hour.map(hour => ({
        ...hour,
        hourLabel: hour.time.split(' ')[1], // выделяем только "14:00"
      }));

      // Фильтруем по выбранной дате
      if (fromDate && toDate) {
        allHours = allHours.filter(hour => {
          const hourDate = hour.time.split(' ')[0];
          return hourDate >= fromDate && hourDate <= toDate;
        });
      }

      setData(allHours);
      setError('');
    } catch (e: any) {
      setError(e.message);
      setData([]);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={city}
        onChange={e => setCity(e.target.value)}
        placeholder="Enter city"
        className='flex justify-self-center rounded p-3'
      />
      <br />
      <label>From: </label>
      <input className="rounded p-1" type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
      <label> To: </label>
      <input className="rounded p-1" type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
      <br />
      <button className='flex justify-self-center mt-5' onClick={handleSearch}>Search</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {data.length > 0 && (
        <div className="w-full h-80 p-4 bg-white rounded-xl shadow-md mt-5">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="time" />
            <YAxis unit="°C" />
            <Tooltip />
            <Line type="monotone" dataKey="temp_c" className="bg-blue-500" />
            </LineChart>
        </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};
