import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Star } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import {
  categoryLabels,
  getPoisByCategory,
  type ExploreCategory,
} from '../data/explore'

const categories: ExploreCategory[] = ['shops', 'pubs', 'walks', 'history']

export function ExplorePage() {
  const { equipmentId } = useParams()
  const [activeCategory, setActiveCategory] = useState<ExploreCategory>('shops')
  const pois = getPoisByCategory(activeCategory)

  return (
    <AppShell title="Explore surroundings">
      <p className="mb-4 text-sm text-muted">
        Discover shops, pubs, walks, and historical sites near this training station.
      </p>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-primary text-white'
                : 'bg-primary-light text-muted hover:text-text'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {pois.map((poi) => (
          <Link
            key={poi.id}
            to={`/e/${equipmentId}/explore/${poi.category}/${poi.id}`}
            className="flex items-center gap-4 rounded-2xl border border-primary-light/60 bg-surface p-4 transition-colors hover:border-primary/40"
          >
            <div
              className="h-14 w-14 shrink-0 rounded-xl"
              style={{ backgroundColor: poi.thumbnailColor }}
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-text">{poi.name}</h3>
              <p className="text-sm text-muted">{poi.shortDescription}</p>
              <div className="mt-1 flex items-center gap-3 text-xs text-muted">
                <span>{poi.distance}</span>
                <span className="flex items-center gap-0.5">
                  <Star size={12} className="fill-accent text-accent" />
                  {poi.rating}
                </span>
              </div>
            </div>
            <ChevronRight size={20} className="shrink-0 text-muted" />
          </Link>
        ))}
      </div>
    </AppShell>
  )
}
