import { Link, useParams } from 'react-router-dom'
import {
  Apple,
  CloudSun,
  Dumbbell,
  MapPin,
  Activity,
} from 'lucide-react'
import { getEquipment } from '../data/equipment'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'

const services = [
  {
    id: 'explore',
    title: 'Explore surroundings',
    description: 'Shops, pubs, walks, and historical points of interest nearby.',
    icon: MapPin,
    badge: 'free' as const,
    path: 'explore',
  },
  {
    id: 'workout',
    title: 'My workout program',
    description: 'Personalised circuit using this equipment and bodyweight exercises.',
    icon: Dumbbell,
    badge: 'signin' as const,
    path: 'workout',
  },
  {
    id: 'nutrition',
    title: 'Nutrition tips',
    description: 'Meal ideas and macros tailored to your training goals.',
    icon: Apple,
    badge: 'signin' as const,
    path: 'nutrition',
  },
  {
    id: 'weather',
    title: 'Weather forecast',
    description: 'Current conditions and 5-day outlook for outdoor training.',
    icon: CloudSun,
    badge: 'free' as const,
    path: 'weather',
  },
]

export function LandingPage() {
  const { equipmentId } = useParams()
  const equipment = getEquipment(equipmentId ?? '')

  return (
    <div className="mx-auto min-h-screen max-w-lg bg-background">
      <div className="relative overflow-hidden bg-primary px-4 pb-8 pt-6 text-white">
        <div className="mb-4 flex items-center gap-2">
          <Activity size={20} />
          <span className="text-sm font-medium opacity-90">Calisthenics Hub</span>
        </div>
        <div className="mb-4 flex h-36 items-center justify-center rounded-2xl bg-white/10">
          <Dumbbell size={48} className="opacity-80" />
        </div>
        <p className="text-sm opacity-80">{equipment.location.park}</p>
        <h1 className="mt-1 text-2xl font-bold">You&apos;re at {equipment.name}</h1>
        <p className="mt-2 text-sm opacity-90">{equipment.description}</p>
      </div>

      <div className="px-4 py-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
          Choose a service
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map(({ id, title, description, icon: Icon, badge, path }) => (
            <Link key={id} to={`/e/${equipmentId}/${path}`} className="block">
              <Card className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-xl bg-primary-light p-2.5 text-primary">
                    <Icon size={22} />
                  </div>
                  <Badge variant={badge}>{badge === 'free' ? 'Free' : 'Sign in'}</Badge>
                </div>
                <h3 className="mt-3 font-semibold text-text">{title}</h3>
                <p className="mt-1 text-sm text-muted">{description}</p>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/admin"
            className="text-xs text-muted hover:text-primary underline-offset-2 hover:underline"
          >
            Admin
          </Link>
        </div>
      </div>
    </div>
  )
}
