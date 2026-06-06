import { analyticsData } from '../../data/analytics'

export function EquipmentTab() {
  const { equipmentStats } = analyticsData

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-text">Equipment</h2>

      <div className="overflow-x-auto rounded-2xl border border-primary-light/60 bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-primary-light/60 bg-primary-light/30">
              <th className="px-4 py-3 text-left font-semibold text-text">Rank</th>
              <th className="px-4 py-3 text-left font-semibold text-text">Equipment</th>
              <th className="px-4 py-3 text-left font-semibold text-text">Location</th>
              <th className="px-4 py-3 text-left font-semibold text-text">Type</th>
              <th className="px-4 py-3 text-right font-semibold text-text">Scans</th>
              <th className="px-4 py-3 text-right font-semibold text-text">Avg age</th>
            </tr>
          </thead>
          <tbody>
            {equipmentStats.map((eq, i) => (
              <tr key={eq.id} className="border-b border-primary-light/40 last:border-0">
                <td className="px-4 py-3 text-muted">#{i + 1}</td>
                <td className="px-4 py-3 font-medium text-text">{eq.name}</td>
                <td className="px-4 py-3 text-muted">{eq.location}</td>
                <td className="px-4 py-3 text-muted">{eq.type}</td>
                <td className="px-4 py-3 text-right font-semibold text-primary">{eq.scans}</td>
                <td className="px-4 py-3 text-right text-muted">{eq.avgUserAge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-muted">
        Equipment ranked by total QR scans. Sample data for monitoring mockup.
      </p>
    </div>
  )
}
