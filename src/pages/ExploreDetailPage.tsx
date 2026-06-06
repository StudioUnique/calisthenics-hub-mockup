import { Link, useParams } from 'react-router-dom'
import { Clock, MapPin, Navigation, Star } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { categoryLabels, getPoi, type ExploreCategory } from '../data/explore'

export function ExploreDetailPage() {
  const { equipmentId, category, poiId } = useParams()
  const poi = getPoi(category as ExploreCategory, poiId ?? '')

  if (!poi) {
    return (
      <AppShell title="Not found">
        <p className="text-muted">Point of interest not found.</p>
        <Link to={`/e/${equipmentId}/explore`} className="mt-4 inline-block text-primary">
          Back to explore
        </Link>
      </AppShell>
    )
  }

  const handleDirections = () => {
    alert(`Opening directions to ${poi.name} at ${poi.address}`)
  }

  return (
    <AppShell title={poi.name}>
      <div
        className="mb-5 h-40 rounded-2xl"
        style={{ backgroundColor: poi.thumbnailColor }}
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
          {categoryLabels[poi.category]}
        </span>
        <span className="flex items-center gap-1 text-sm text-muted">
          <Star size={14} className="fill-accent text-accent" />
          {poi.rating}
        </span>
        <span className="text-sm text-muted">{poi.distance}</span>
      </div>

      <p className="text-text leading-relaxed">{poi.fullDescription}</p>

      <Card className="mt-5 space-y-3">
        <div className="flex items-start gap-3">
          <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-medium text-text">Address</p>
            <p className="text-sm text-muted">{poi.address}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock size={18} className="mt-0.5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-medium text-text">Opening hours</p>
            <p className="text-sm text-muted">{poi.hours}</p>
          </div>
        </div>
      </Card>

      <Button fullWidth className="mt-5" onClick={handleDirections}>
        <Navigation size={18} className="mr-2 inline" />
        Get directions
      </Button>

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold text-text">Tips</h3>
        <ul className="space-y-2">
          {poi.tips.map((tip) => (
            <li key={tip} className="flex items-start gap-2 text-sm text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  )
}
