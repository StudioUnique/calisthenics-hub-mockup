import { Cloud, CloudRain, CloudSun, Sun, Wind } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { getEquipment } from '../data/equipment'
import { getWeatherForCity } from '../data/weather'
import { useParams } from 'react-router-dom'

function WeatherIcon({ icon, size = 24 }: { icon: string; size?: number }) {
  switch (icon) {
    case 'sunny':
      return <Sun size={size} className="text-accent" />
    case 'rain':
      return <CloudRain size={size} className="text-muted" />
    case 'cloudy':
      return <Cloud size={size} className="text-muted" />
    default:
      return <CloudSun size={size} className="text-primary" />
  }
}

const suitabilityBadge: Record<string, 'free' | 'success' | 'neutral'> = {
  excellent: 'success',
  good: 'free',
  fair: 'neutral',
  poor: 'neutral',
}

export function WeatherPage() {
  const { equipmentId } = useParams()
  const equipment = getEquipment(equipmentId ?? '')
  const weather = getWeatherForCity(equipment.location.city)

  return (
    <AppShell title="Weather forecast">
      <Card className="mb-5">
        <p className="text-sm text-muted">{weather.location}</p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-5xl font-bold text-text">{weather.current.temperature}°</p>
            <p className="text-sm text-muted">{weather.current.condition}</p>
            <p className="mt-1 text-sm text-muted">
              Feels like {weather.current.feelsLike}°
            </p>
          </div>
          <WeatherIcon icon={weather.current.icon} size={56} />
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
          <span className="flex items-center gap-1">
            <Wind size={14} />
            {weather.current.windSpeed} km/h
          </span>
          <span>UV {weather.current.uvIndex}</span>
          <span>Humidity {weather.current.humidity}%</span>
        </div>

        <div className="mt-4">
          <Badge variant={suitabilityBadge[weather.current.workoutSuitability] ?? 'neutral'}>
            {weather.current.workoutMessage}
          </Badge>
        </div>
      </Card>

      <section className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-text">Next 8 hours</h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {weather.hourly.map((hour) => (
            <div
              key={hour.time}
              className="flex shrink-0 flex-col items-center rounded-2xl bg-surface border border-primary-light/60 px-4 py-3"
            >
              <p className="text-xs text-muted">{hour.time}</p>
              <WeatherIcon icon={hour.icon} size={20} />
              <p className="mt-1 text-sm font-semibold">{hour.temperature}°</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-text">5-day forecast</h3>
        <div className="space-y-2">
          {weather.daily.map((day) => (
            <div
              key={day.date}
              className="flex items-center justify-between rounded-2xl bg-surface border border-primary-light/60 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <WeatherIcon icon={day.icon} size={20} />
                <div>
                  <p className="font-medium text-text">{day.dayName}</p>
                  <p className="text-xs text-muted">{day.condition}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-semibold text-text">{day.high}°</span>
                <span className="text-muted"> / {day.low}°</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="text-center text-xs text-muted">
        Powered by Open-Meteo (future integration)
      </p>
    </AppShell>
  )
}
