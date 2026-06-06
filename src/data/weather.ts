export interface WeatherHour {
  time: string
  temperature: number
  condition: string
  icon: string
}

export interface WeatherDay {
  date: string
  dayName: string
  high: number
  low: number
  condition: string
  icon: string
}

export interface WeatherData {
  location: string
  current: {
    temperature: number
    feelsLike: number
    condition: string
    icon: string
    windSpeed: number
    uvIndex: number
    humidity: number
    workoutSuitability: 'excellent' | 'good' | 'fair' | 'poor'
    workoutMessage: string
  }
  hourly: WeatherHour[]
  daily: WeatherDay[]
}

export const weatherMock: WeatherData = {
  location: 'London, Thames Riverside Park',
  current: {
    temperature: 18,
    feelsLike: 17,
    condition: 'Partly cloudy',
    icon: 'partly-cloudy',
    windSpeed: 12,
    uvIndex: 5,
    humidity: 62,
    workoutSuitability: 'good',
    workoutMessage: 'Good conditions for outdoor training',
  },
  hourly: [
    { time: 'Now', temperature: 18, condition: 'Partly cloudy', icon: 'partly-cloudy' },
    { time: '14:00', temperature: 19, condition: 'Sunny', icon: 'sunny' },
    { time: '15:00', temperature: 20, condition: 'Sunny', icon: 'sunny' },
    { time: '16:00', temperature: 20, condition: 'Partly cloudy', icon: 'partly-cloudy' },
    { time: '17:00', temperature: 19, condition: 'Cloudy', icon: 'cloudy' },
    { time: '18:00', temperature: 17, condition: 'Cloudy', icon: 'cloudy' },
    { time: '19:00', temperature: 16, condition: 'Light rain', icon: 'rain' },
    { time: '20:00', temperature: 15, condition: 'Light rain', icon: 'rain' },
  ],
  daily: [
    { date: '2026-06-06', dayName: 'Today', high: 20, low: 14, condition: 'Partly cloudy', icon: 'partly-cloudy' },
    { date: '2026-06-07', dayName: 'Sun', high: 22, low: 15, condition: 'Sunny', icon: 'sunny' },
    { date: '2026-06-08', dayName: 'Mon', high: 21, low: 14, condition: 'Sunny', icon: 'sunny' },
    { date: '2026-06-09', dayName: 'Tue', high: 19, low: 13, condition: 'Cloudy', icon: 'cloudy' },
    { date: '2026-06-10', dayName: 'Wed', high: 18, low: 12, condition: 'Rain', icon: 'rain' },
    { date: '2026-06-11', dayName: 'Thu', high: 20, low: 13, condition: 'Partly cloudy', icon: 'partly-cloudy' },
  ],
}

export function getWeatherForCity(city: string): WeatherData {
  return { ...weatherMock, location: `${city}, Thames Riverside Park` }
}
