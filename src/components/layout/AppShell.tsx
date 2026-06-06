import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin } from 'lucide-react'
import { getEquipment } from '../../data/equipment'

interface AppShellProps {
  children: React.ReactNode
  showBack?: boolean
  title?: string
}

export function AppShell({ children, showBack = true, title }: AppShellProps) {
  const { equipmentId } = useParams()
  const equipment = getEquipment(equipmentId ?? '')

  return (
    <div className="mx-auto min-h-screen max-w-lg bg-background">
      <header className="sticky top-0 z-40 border-b border-primary-light/60 bg-surface/95 backdrop-blur-sm">
        <div className="flex items-center gap-3 px-4 py-3">
          {showBack && equipmentId && (
            <Link
              to={`/e/${equipmentId}`}
              className="flex min-h-12 min-w-12 items-center justify-center rounded-xl text-primary hover:bg-primary-light"
              aria-label="Back to home"
            >
              <ArrowLeft size={22} />
            </Link>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-text">
              {title ?? equipment.name}
            </p>
            <p className="flex items-center gap-1 truncate text-xs text-muted">
              <MapPin size={12} />
              {equipment.location.park}, {equipment.location.city}
            </p>
          </div>
        </div>
      </header>
      <main className="px-4 py-6 pb-24">{children}</main>
      {showBack && equipmentId && (
        <footer className="fixed bottom-0 left-0 right-0 border-t border-primary-light/60 bg-surface/95 backdrop-blur-sm">
          <div className="mx-auto max-w-lg px-4 py-3">
            <Link
              to={`/e/${equipmentId}`}
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary-light text-sm font-semibold text-primary"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </footer>
      )}
    </div>
  )
}
