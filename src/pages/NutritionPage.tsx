import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Modal } from '../components/ui/Modal'
import { useAuth } from '../context/AuthContext'
import { useProfile } from '../context/ProfileContext'
import { getNutritionContent } from '../data/nutrition'
import { goalLabels } from '../data/workouts'

export function NutritionPage() {
  const { equipmentId } = useParams()
  const { isAuthenticated, login } = useAuth()
  const { hasProfile, profile } = useProfile()
  const [showAuthModal, setShowAuthModal] = useState(!isAuthenticated)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (authName && authEmail) {
      login(authName, authEmail)
      setShowAuthModal(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <AppShell title="Nutrition tips">
        <Modal open={showAuthModal} onClose={() => {}} title="Quick sign up">
          <p className="mb-4 text-sm text-muted">
            Sign up to access personalised nutrition tips.
          </p>
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Name</label>
              <input
                type="text"
                required
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
              />
            </div>
            <Button type="submit" fullWidth>Continue</Button>
          </form>
        </Modal>
        <p className="text-muted">Please sign in to continue.</p>
      </AppShell>
    )
  }

  if (!hasProfile || !profile) {
    return (
      <AppShell title="Nutrition tips">
        <Card className="text-center">
          <h3 className="font-semibold text-text">Profile required</h3>
          <p className="mt-2 text-sm text-muted">
            We need your body data and training goals to personalise nutrition tips.
            Complete the workout questionnaire first.
          </p>
          <Link to={`/e/${equipmentId}/workout`} className="mt-4 block">
            <Button fullWidth>Complete profile first</Button>
          </Link>
        </Card>
      </AppShell>
    )
  }

  const content = getNutritionContent(profile)
  const { macroSummary } = content

  return (
    <AppShell title="Nutrition tips">
      <p className="mb-4 text-sm text-muted">
        Personalised for your {goalLabels[profile.goal].toLowerCase()} goal.
      </p>

      <Card className="mb-5 bg-primary-light/50">
        <h3 className="text-sm font-semibold text-text">Daily macro targets</h3>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <p className="text-2xl font-bold text-primary">{macroSummary.calories}</p>
            <p className="text-xs text-muted">kcal</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{macroSummary.protein}g</p>
            <p className="text-xs text-muted">Protein</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{macroSummary.carbs}g</p>
            <p className="text-xs text-muted">Carbs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{macroSummary.fat}g</p>
            <p className="text-xs text-muted">Fat</p>
          </div>
        </div>
      </Card>

      <section className="mb-6">
        <h3 className="mb-2 font-semibold text-text">Hydration</h3>
        <p className="text-sm text-muted">{content.hydration}</p>
      </section>

      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-text">Pre-workout snacks</h3>
        <ul className="space-y-2">
          {content.preWorkout.map((item) => (
            <li key={item} className="rounded-xl bg-primary-light/40 px-4 py-2.5 text-sm text-text">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-text">Post-workout recovery</h3>
        <ul className="space-y-2">
          {content.postWorkout.map((item) => (
            <li key={item} className="rounded-xl bg-primary-light/40 px-4 py-2.5 text-sm text-text">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-text">Sample meal plan</h3>
        <div className="space-y-3">
          {content.mealIdeas.map(({ meal, description }) => (
            <Card key={meal}>
              <p className="text-xs font-semibold uppercase text-primary">{meal}</p>
              <p className="mt-1 text-sm text-muted">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-text">Key tips</h3>
        <ul className="space-y-2">
          {content.tips.map((tip) => (
            <li key={tip} className="flex items-start gap-2 text-sm text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
              {tip}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="mb-3 font-semibold text-text">FAQ</h3>
        <div className="space-y-2">
          {content.faq.map((item, i) => (
            <Card key={item.question}>
              <button
                type="button"
                className="flex w-full items-center justify-between text-left"
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
              >
                <span className="font-medium text-text">{item.question}</span>
                {expandedFaq === i ? (
                  <ChevronUp size={18} className="text-muted" />
                ) : (
                  <ChevronDown size={18} className="text-muted" />
                )}
              </button>
              {expandedFaq === i && (
                <p className="mt-3 text-sm text-muted">{item.answer}</p>
              )}
            </Card>
          ))}
        </div>
      </section>
    </AppShell>
  )
}
