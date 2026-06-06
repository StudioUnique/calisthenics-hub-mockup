import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Clock, Dumbbell, PersonStanding, Timer } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Stepper } from '../components/layout/Stepper'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Modal } from '../components/ui/Modal'
import { Badge } from '../components/ui/Badge'
import { useAuth } from '../context/AuthContext'
import { useProfile } from '../context/ProfileContext'
import { getEquipment } from '../data/equipment'
import {
  fitnessLevelLabels,
  goalLabels,
  type FitnessGoal,
  type FitnessLevel,
  type Sex,
  type UserProfile,
} from '../data/workouts'
import { generateProgram } from '../lib/generateProgram'
import type { Exercise } from '../data/workouts'

const STEPS = ['Body metrics', 'Fitness level', 'Goal', 'Review']

const typeBadge: Record<string, 'free' | 'success' | 'neutral'> = {
  equipment: 'success',
  bodyweight: 'free',
  cardio: 'neutral',
}

export function WorkoutPage() {
  const { equipmentId } = useParams()
  const equipment = getEquipment(equipmentId ?? '')
  const { isAuthenticated, login } = useAuth()
  const { profile, setProfile } = useProfile()

  const [showAuthModal, setShowAuthModal] = useState(!isAuthenticated)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [step, setStep] = useState(0)
  const [programGenerated, setProgramGenerated] = useState(false)

  const [form, setForm] = useState<UserProfile>({
    weight: profile?.weight ?? 70,
    height: profile?.height ?? 175,
    age: profile?.age ?? 30,
    sex: profile?.sex ?? 'male',
    fitnessLevel: profile?.fitnessLevel ?? 'intermediate',
    goal: profile?.goal ?? 'muscle',
  })

  const program = generateProgram(equipment.type, form)

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (authName && authEmail) {
      login(authName, authEmail)
      setShowAuthModal(false)
    }
  }

  const handleGenerate = () => {
    setProfile(form)
    setProgramGenerated(true)
  }

  if (programGenerated) {
    return (
      <AppShell title="Your workout program">
        <div className="mb-4 flex items-center gap-2 rounded-2xl bg-primary-light px-4 py-3">
          <Clock size={18} className="text-primary" />
          <span className="text-sm font-medium text-primary">
            Estimated duration: {program.estimatedDuration}
          </span>
        </div>

        <section className="mb-6">
          <h3 className="mb-3 font-semibold text-text">Warm-up</h3>
          <ul className="space-y-2">
            {program.warmUp.map((item: string) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted">
                <Timer size={14} className="mt-0.5 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-6">
          <h3 className="mb-3 font-semibold text-text">Circuit</h3>
          <div className="space-y-3">
            {program.exercises.map((ex: Exercise, i: number) => (
              <Card key={ex.name}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-muted">Exercise {i + 1}</p>
                    <h4 className="font-semibold text-text">{ex.name}</h4>
                  </div>
                  <Badge variant={typeBadge[ex.type] ?? 'neutral'}>
                    {ex.type}
                  </Badge>
                </div>
                <div className="mt-3 flex gap-4 text-sm text-muted">
                  <span>{ex.sets} sets</span>
                  <span>{ex.reps} reps</span>
                  <span>{ex.rest} rest</span>
                </div>
                {ex.notes && (
                  <p className="mt-2 text-xs text-muted italic">{ex.notes}</p>
                )}
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h3 className="mb-3 font-semibold text-text">Cool-down</h3>
          <ul className="space-y-2">
            {program.coolDown.map((item: string) => (
              <li key={item} className="text-sm text-muted">{item}</li>
            ))}
          </ul>
        </section>

        <Link to={`/e/${equipmentId}/nutrition`}>
          <Button fullWidth variant="accent">
            View nutrition tips for this program
          </Button>
        </Link>
      </AppShell>
    )
  }

  return (
    <AppShell title="My workout program">
      <Modal open={showAuthModal} onClose={() => {}} title="Quick sign up">
        <p className="mb-4 text-sm text-muted">
          Create a free account to save your personalised workout program.
        </p>
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-text">Name</label>
            <input
              type="text"
              required
              value={authName}
              onChange={(e) => setAuthName(e.target.value)}
              className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text">Email</label>
            <input
              type="email"
              required
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
              placeholder="you@example.com"
            />
          </div>
          <Button type="submit" fullWidth>Continue</Button>
        </form>
      </Modal>

      <p className="mb-4 text-sm text-muted">
        Tell us about yourself and we&apos;ll build a circuit for {equipment.name}.
      </p>

      <Stepper steps={STEPS} currentStep={step} />

      {step === 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Weight (kg)</label>
              <input
                type="number"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Height (cm)</label>
              <input
                type="number"
                value={form.height}
                onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Age</label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
              className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Sex</label>
            <select
              value={form.sex}
              onChange={(e) => setForm({ ...form, sex: e.target.value as Sex })}
              className="w-full rounded-xl border border-primary-light bg-background px-4 py-3 text-sm"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-3">
          {(Object.keys(fitnessLevelLabels) as FitnessLevel[]).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setForm({ ...form, fitnessLevel: level })}
              className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                form.fitnessLevel === level
                  ? 'border-primary bg-primary-light'
                  : 'border-primary-light/60 bg-surface'
              }`}
            >
              <p className="font-semibold text-text">{fitnessLevelLabels[level]}</p>
              <p className="mt-1 text-sm text-muted">
                {level === 'beginner' && 'New to calisthenics or returning after a break'}
                {level === 'intermediate' && 'Regular training, comfortable with basics'}
                {level === 'advanced' && 'Experienced with advanced movements'}
              </p>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          {(Object.keys(goalLabels) as FitnessGoal[]).map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => setForm({ ...form, goal })}
              className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                form.goal === goal
                  ? 'border-primary bg-primary-light'
                  : 'border-primary-light/60 bg-surface'
              }`}
            >
              <div className="flex items-center gap-3">
                {goal === 'muscle' && <Dumbbell size={20} className="text-primary" />}
                {goal === 'fat_loss' && <PersonStanding size={20} className="text-primary" />}
                {goal === 'endurance' && <Timer size={20} className="text-primary" />}
                <p className="font-semibold text-text">{goalLabels[goal]}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <Card>
          <h3 className="font-semibold text-text">Review your profile</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Weight</dt>
              <dd className="font-medium">{form.weight} kg</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Height</dt>
              <dd className="font-medium">{form.height} cm</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Age</dt>
              <dd className="font-medium">{form.age}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Fitness level</dt>
              <dd className="font-medium">{fitnessLevelLabels[form.fitnessLevel]}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Goal</dt>
              <dd className="font-medium">{goalLabels[form.goal]}</dd>
            </div>
          </dl>
        </Card>
      )}

      <div className="mt-6 flex gap-3">
        {step > 0 && (
          <Button variant="ghost" onClick={() => setStep(step - 1)} className="flex-1">
            Back
          </Button>
        )}
        {step < STEPS.length - 1 ? (
          <Button onClick={() => setStep(step + 1)} className="flex-1">
            Next
          </Button>
        ) : (
          <Button onClick={handleGenerate} className="flex-1">
            Generate my circuit
          </Button>
        )}
      </div>
    </AppShell>
  )
}
