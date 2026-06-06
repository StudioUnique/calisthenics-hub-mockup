import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Clock, QrCode, Timer, Users } from 'lucide-react'
import { StatCard } from '../../components/ui/StatCard'
import { analyticsData } from '../../data/analytics'

export function OverviewTab() {
  const { kpis, serviceBreakdown, dailyScans } = analyticsData

  const chartData = dailyScans.map((d) => ({
    ...d,
    label: d.date.slice(5),
  }))

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-text">Overview</h2>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total QR scans" value={kpis.totalScans.toLocaleString()} icon={QrCode} />
        <StatCard label="Sessions today" value={kpis.sessionsToday} icon={Timer} subtext="Live mock data" />
        <StatCard label="Avg session" value={kpis.avgSessionDuration} icon={Clock} />
        <StatCard label="Registered users" value={kpis.registeredUsers} icon={Users} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <h3 className="mb-4 font-semibold text-text">Daily scans (last 30 days)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F4F1" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#5C736B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#5C736B" />
              <Tooltip />
              <Line type="monotone" dataKey="scans" stroke="#1B7F6E" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <p className="mt-2 text-xs text-muted">Source: mock analytics · last 30 days</p>
        </div>

        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <h3 className="mb-4 font-semibold text-text">Service usage mix</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={serviceBreakdown}
                dataKey="percentage"
                nameKey="service"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, value }) => `${name} ${value}%`}
              >
                {serviceBreakdown.map((entry) => (
                  <Cell key={entry.service} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <p className="mt-2 text-xs text-muted">Source: mock analytics · all time</p>
        </div>
      </div>
    </div>
  )
}
