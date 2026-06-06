import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { analyticsData } from '../../data/analytics'

export function UsageTab() {
  const { peakHours, sessionDurations, recentActivity } = analyticsData

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-text">Usage</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <h3 className="mb-4 font-semibold text-text">Peak hours (sessions)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={peakHours}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F4F1" />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} stroke="#5C736B" interval={1} />
              <YAxis tick={{ fontSize: 11 }} stroke="#5C736B" label={{ value: 'Sessions', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="sessions" fill="#264653" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-2 text-xs text-muted">Source: mock analytics · daily average</p>
        </div>

        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <h3 className="mb-4 font-semibold text-text">Session duration distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={sessionDurations}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F4F1" />
              <XAxis dataKey="range" tick={{ fontSize: 11 }} stroke="#5C736B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#5C736B" label={{ value: 'Sessions', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#E76F51" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-2 text-xs text-muted">Source: mock analytics · all sessions</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-primary-light/60 bg-surface">
        <h3 className="border-b border-primary-light/60 px-5 py-4 font-semibold text-text">
          Recent activity
        </h3>
        <div className="divide-y divide-primary-light/40">
          {recentActivity.map((event) => (
            <div key={event.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <div>
                <p className="text-sm font-medium text-text">{event.detail}</p>
                <p className="text-xs text-muted">{event.equipment}</p>
              </div>
              <div className="text-right">
                <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary">
                  {event.event}
                </span>
                <p className="mt-1 text-xs text-muted">{event.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
