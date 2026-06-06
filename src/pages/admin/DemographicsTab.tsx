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

export function DemographicsTab() {
  const { demographics } = analyticsData

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-text">Demographics</h2>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <p className="text-sm text-muted">Average age</p>
          <p className="text-3xl font-bold text-text">{demographics.avgAge}</p>
        </div>
        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <p className="text-sm text-muted">Average weight</p>
          <p className="text-3xl font-bold text-text">{demographics.avgWeight} kg</p>
        </div>
        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <p className="text-sm text-muted">Average height</p>
          <p className="text-3xl font-bold text-text">{demographics.avgHeight} cm</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <h3 className="mb-4 font-semibold text-text">Age distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={demographics.ageBuckets}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F4F1" />
              <XAxis dataKey="range" tick={{ fontSize: 11 }} stroke="#5C736B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#5C736B" label={{ value: 'Users', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#1B7F6E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5">
          <h3 className="mb-4 font-semibold text-text">Gender split (%)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={demographics.genderSplit}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F4F1" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#5C736B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#5C736B" label={{ value: 'Percent', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#2A9D8F" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-primary-light/60 bg-surface p-5 lg:col-span-2">
          <h3 className="mb-4 font-semibold text-text">Fitness level distribution (%)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={demographics.fitnessLevels}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F4F1" />
              <XAxis dataKey="level" tick={{ fontSize: 11 }} stroke="#5C736B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#5C736B" label={{ value: 'Percent', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#F4A261" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-primary-light/60 bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-primary-light/60 bg-primary-light/30">
              <th className="px-4 py-3 text-left font-semibold text-text">Metric</th>
              <th className="px-4 py-3 text-left font-semibold text-text">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-primary-light/40">
              <td className="px-4 py-3 text-muted">Average age</td>
              <td className="px-4 py-3 font-medium">{demographics.avgAge} years</td>
            </tr>
            <tr className="border-b border-primary-light/40">
              <td className="px-4 py-3 text-muted">Average weight</td>
              <td className="px-4 py-3 font-medium">{demographics.avgWeight} kg</td>
            </tr>
            <tr>
              <td className="px-4 py-3 text-muted">Average height</td>
              <td className="px-4 py-3 font-medium">{demographics.avgHeight} cm</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
