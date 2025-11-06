// App.tsx
import React from 'react';
import { WeatherChartWithDateRange } from './components/WeatherChart';

const App: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-blue-500 shadow-lg shadow-blue-300/20 p-5 rounded">
        <h1 className="text-2xl font-bold text-center mb-5">Weather App</h1>
        <WeatherChartWithDateRange />
      </div>
    </div>
  );
};

export default App;
