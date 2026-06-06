import { NavLink, Outlet } from 'react-router-dom'
import { Activity, BarChart3, LayoutDashboard, Users } from 'lucide-react'

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/demographics', label: 'Demographics', icon: Users },
  { to: '/admin/usage', label: 'Usage', icon: BarChart3 },
  { to: '/admin/equipment', label: 'Equipment', icon: Activity },
]

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-background lg:flex">
      <aside className="border-b border-primary-light/60 bg-admin lg:fixed lg:inset-y-0 lg:w-64 lg:border-b-0 lg:border-r">
        <div className="px-6 py-5">
          <h1 className="text-lg font-bold text-white">Calisthenics Hub</h1>
          <p className="text-xs text-white/60">Admin Dashboard</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:pb-0">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 lg:ml-64">
        <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
