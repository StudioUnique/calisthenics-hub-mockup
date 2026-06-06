import type { FitnessGoal, FitnessLevel, UserProfile } from '../data/workouts'
import {
  bodyweightAddons,
  cardioAddons,
  coolDownTemplate,
  equipmentExercises,
  warmUpTemplate,
  type Exercise,
  type WorkoutProgram,
} from '../data/workouts'

function scaleReps(exercise: Exercise, level: FitnessLevel): Exercise {
  const multiplier = level === 'beginner' ? 0.7 : level === 'intermediate' ? 1 : 1.2
  const sets = Math.max(2, Math.round(exercise.sets * (level === 'beginner' ? 0.8 : 1)))
  const rest =
    level === 'beginner'
      ? exercise.rest.replace(/\d+/, (n: string) => String(Math.round(Number(n) * 1.3)))
      : level === 'advanced'
        ? exercise.rest.replace(/\d+/, (n: string) => String(Math.round(Number(n) * 0.85)))
        : exercise.rest

  return {
    ...exercise,
    sets,
    rest,
    reps: level === 'advanced' && !exercise.reps.includes('min') && !exercise.reps.includes('m')
      ? exercise.reps.replace(/\d+/g, (n: string) => String(Math.round(Number(n) * multiplier)))
      : exercise.reps,
  }
}

function pickCardio(goal: FitnessGoal, level: FitnessLevel): Exercise {
  if (goal === 'endurance') return scaleReps(cardioAddons[1], level)
  if (goal === 'fat_loss') return scaleReps(cardioAddons[0], level)
  return scaleReps(cardioAddons[2], level)
}

export function generateProgram(
  equipmentType: string,
  profile: UserProfile,
): WorkoutProgram {
  const equipment = equipmentExercises[equipmentType] ?? equipmentExercises.pull_up_bar
  const scaledEquipment = equipment.slice(0, 3).map((e) => scaleReps(e, profile.fitnessLevel))
  const scaledBodyweight = bodyweightAddons
    .slice(0, profile.goal === 'muscle' ? 3 : 2)
    .map((e) => scaleReps(e, profile.fitnessLevel))
  const cardio = pickCardio(profile.goal, profile.fitnessLevel)

  const exercises = [...scaledEquipment, ...scaledBodyweight, cardio]

  const baseMinutes = profile.fitnessLevel === 'beginner' ? 28 : profile.fitnessLevel === 'intermediate' ? 35 : 42
  const ageAdjust = profile.age > 45 ? 5 : 0

  return {
    warmUp: warmUpTemplate,
    exercises,
    coolDown: coolDownTemplate,
    estimatedDuration: `${baseMinutes + ageAdjust} min`,
  }
}
