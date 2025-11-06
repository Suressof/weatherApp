export interface Condition {
  text: string;
  icon: string;
}

export interface ForecastHour {
  time: string;
  temp_c: number;
  condition: Condition;
}

export interface ForecastDay {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    condition: Condition;
  };
  hour: ForecastHour[];
}

export interface Forecast {
  forecastday: ForecastDay[];
}

export interface Location {
  name: string;
  country: string;
}

export interface WeatherForecastResponse {
  location: Location;
  forecast: Forecast;
}
