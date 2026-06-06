export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced'
export type FitnessGoal = 'muscle' | 'fat_loss' | 'endurance'
export type Sex = 'male' | 'female' | 'other'

export interface UserProfile {
  weight: number
  height: number
  age: number
  sex: Sex
  fitnessLevel: FitnessLevel
  goal: FitnessGoal
}

export interface Exercise {
  name: string
  type: 'equipment' | 'bodyweight' | 'cardio'
  sets: number
  reps: string
  rest: string
  notes?: string
}

export interface WorkoutProgram {
  warmUp: string[]
  exercises: Exercise[]
  coolDown: string[]
  estimatedDuration: string
}

export const fitnessLevelLabels: Record<FitnessLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

export const goalLabels: Record<FitnessGoal, string> = {
  muscle: 'Build muscle',
  fat_loss: 'Lose fat',
  endurance: 'Improve endurance',
}

export const equipmentExercises: Record<string, Exercise[]> = {
  pull_up_bar: [
    { name: 'Pull-ups', type: 'equipment', sets: 3, reps: '6–10', rest: '90s', notes: 'Full range of motion' },
    { name: 'Chin-ups', type: 'equipment', sets: 3, reps: '6–8', rest: '90s' },
    { name: 'Hanging leg raises', type: 'equipment', sets: 3, reps: '10–12', rest: '60s' },
    { name: 'Australian rows', type: 'equipment', sets: 3, reps: '12–15', rest: '60s' },
  ],
  dip_station: [
    { name: 'Parallel bar dips', type: 'equipment', sets: 3, reps: '8–12', rest: '90s' },
    { name: 'L-sit hold', type: 'equipment', sets: 3, reps: '15–30s', rest: '60s' },
    { name: 'Push-up bar rows', type: 'equipment', sets: 3, reps: '12–15', rest: '60s' },
  ],
}

export const bodyweightAddons: Exercise[] = [
  { name: 'Push-ups', type: 'bodyweight', sets: 3, reps: '15–20', rest: '45s' },
  { name: 'Squats', type: 'bodyweight', sets: 3, reps: '20–25', rest: '45s' },
  { name: 'Lunges', type: 'bodyweight', sets: 3, reps: '12 each leg', rest: '45s' },
  { name: 'Plank', type: 'bodyweight', sets: 3, reps: '45–60s', rest: '30s' },
  { name: 'Burpees', type: 'bodyweight', sets: 3, reps: '10–12', rest: '60s' },
]

export const cardioAddons: Exercise[] = [
  { name: '400 m sprint interval', type: 'cardio', sets: 4, reps: '400 m', rest: '90s', notes: 'Use park sprint lane' },
  { name: 'Steady jog', type: 'cardio', sets: 1, reps: '10 min', rest: '—' },
  { name: 'Jump rope', type: 'cardio', sets: 3, reps: '2 min', rest: '60s' },
]

export const warmUpTemplate = [
  '5 min light jog or brisk walk along Thames Path',
  'Arm circles — 20 each direction',
  'Hip openers — 10 each leg',
  'Scapular pull-ups — 2 × 8 (activation)',
]

export const coolDownTemplate = [
  '5 min easy walk',
  'Chest stretch against bar — 30s each side',
  'Lat stretch — 30s each arm',
  'Deep breathing — 2 min',
]
