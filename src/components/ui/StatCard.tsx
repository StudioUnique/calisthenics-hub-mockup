import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  icon?: LucideIcon
  subtext?: string
}

export function StatCard({ label, value, icon: Icon, subtext }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-surface border border-primary-light/60 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-1 text-2xl font-bold text-text">{value}</p>
          {subtext && <p className="mt-1 text-xs text-muted">{subtext}</p>}
        </div>
        {Icon && (
          <div className="rounded-xl bg-primary-light p-2.5 text-primary">
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  )
}
