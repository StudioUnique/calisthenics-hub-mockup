import type { FitnessGoal, FitnessLevel } from './workouts'

export interface MacroSummary {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface NutritionContent {
  macroSummary: MacroSummary
  hydration: string
  preWorkout: string[]
  postWorkout: string[]
  mealIdeas: { meal: string; description: string }[]
  tips: string[]
  faq: { question: string; answer: string }[]
}

const baseContent: Record<FitnessGoal, Omit<NutritionContent, 'macroSummary'>> = {
  muscle: {
    hydration: 'Aim for 2.5–3 L water daily. Add 500 ml per hour of outdoor training.',
    preWorkout: [
      'Greek yogurt with banana and honey (45 min before)',
      'Rice cakes with almond butter',
      'Oatmeal with berries',
    ],
    postWorkout: [
      'Protein shake with milk within 30 min',
      'Chicken wrap with whole-grain tortilla',
      'Cottage cheese with pineapple',
    ],
    mealIdeas: [
      { meal: 'Breakfast', description: 'Scrambled eggs, avocado toast, and orange' },
      { meal: 'Lunch', description: 'Grilled chicken, quinoa, roasted vegetables' },
      { meal: 'Dinner', description: 'Salmon, sweet potato, steamed broccoli' },
      { meal: 'Snack', description: 'Mixed nuts and a protein bar' },
    ],
    tips: [
      'Prioritize protein at every meal — target 1.6–2.0 g per kg body weight.',
      'Eat complex carbs around training for energy and recovery.',
      'Include omega-3 sources (salmon, walnuts) for joint health.',
      'Don\'t skip post-workout nutrition within the 30-minute window.',
    ],
    faq: [
      {
        question: 'Do I need protein powder?',
        answer: 'Not required, but convenient if you struggle to hit protein targets through whole foods alone.',
      },
      {
        question: 'Can I build muscle with bodyweight only?',
        answer: 'Yes — progressive overload through harder variations, more reps, and slower tempo drives muscle growth.',
      },
    ],
  },
  fat_loss: {
    hydration: 'Drink 2–2.5 L daily. Thirst is often mistaken for hunger during outdoor sessions.',
    preWorkout: [
      'Black coffee or green tea (30 min before)',
      'Apple with a small handful of almonds',
      'Hard-boiled egg and cucumber slices',
    ],
    postWorkout: [
      'Lean protein salad with olive oil dressing',
      'Tuna on whole-grain crackers',
      'Smoothie with spinach, protein, and berries',
    ],
    mealIdeas: [
      { meal: 'Breakfast', description: 'Vegetable omelette with side salad' },
      { meal: 'Lunch', description: 'Turkey lettuce wraps with hummus' },
      { meal: 'Dinner', description: 'Baked cod, cauliflower rice, green beans' },
      { meal: 'Snack', description: 'Carrot sticks with hummus' },
    ],
    tips: [
      'Maintain a moderate calorie deficit — aim for 300–500 kcal below maintenance.',
      'Keep protein high to preserve muscle during fat loss.',
      'Fill half your plate with vegetables at lunch and dinner.',
      'Limit liquid calories — water is your best training companion.',
    ],
    faq: [
      {
        question: 'Should I eat before morning outdoor training?',
        answer: 'Light option is fine. If energy is low, a small carb snack 30 min before helps performance.',
      },
      {
        question: 'How fast should I lose weight?',
        answer: '0.5–1 kg per week is sustainable and preserves strength gains from calisthenics.',
      },
    ],
  },
  endurance: {
    hydration: '3+ L daily, plus electrolytes on sessions over 45 min in warm weather.',
    preWorkout: [
      'Banana with peanut butter',
      'Overnight oats with honey',
      'Whole-grain toast with jam',
    ],
    postWorkout: [
      'Chocolate milk (classic recovery ratio)',
      'Rice bowl with lean protein and vegetables',
      'Fruit smoothie with oats',
    ],
    mealIdeas: [
      { meal: 'Breakfast', description: 'Porridge with banana, honey, and seeds' },
      { meal: 'Lunch', description: 'Pasta with lean mince and tomato sauce' },
      { meal: 'Dinner', description: 'Stir-fry with rice noodles and tofu' },
      { meal: 'Snack', description: 'Dates and rice cakes' },
    ],
    tips: [
      'Carbs are your primary fuel — don\'t fear them for endurance goals.',
      'Practice your pre-session meal timing to avoid stomach issues outdoors.',
      'Replenish glycogen within 2 hours after long sessions.',
      'Include iron-rich foods (spinach, lean red meat) for oxygen transport.',
    ],
    faq: [
      {
        question: 'Do I need sports drinks?',
        answer: 'For sessions under 60 min, water is enough. Longer or hot sessions benefit from electrolytes.',
      },
      {
        question: 'How many carbs per day?',
        answer: 'Endurance athletes typically need 5–7 g carbs per kg body weight on training days.',
      },
    ],
  },
}

function calculateMacros(profile: { weight: number; goal: FitnessGoal; fitnessLevel: FitnessLevel }): MacroSummary {
  const bmr = 10 * profile.weight + 6.25 * 175 - 5 * 30 + 5
  const activityMultiplier = profile.fitnessLevel === 'beginner' ? 1.4 : profile.fitnessLevel === 'intermediate' ? 1.55 : 1.7
  let calories = Math.round(bmr * activityMultiplier)

  if (profile.goal === 'fat_loss') calories -= 400
  if (profile.goal === 'muscle') calories += 300

  const protein = Math.round(profile.weight * (profile.goal === 'muscle' ? 2.0 : 1.6))
  const fat = Math.round((calories * 0.25) / 9)
  const carbs = Math.round((calories - protein * 4 - fat * 9) / 4)

  return { calories, protein, carbs, fat }
}

export function getNutritionContent(profile: {
  weight: number
  goal: FitnessGoal
  fitnessLevel: FitnessLevel
}): NutritionContent {
  const base = baseContent[profile.goal]
  return {
    ...base,
    macroSummary: calculateMacros(profile),
  }
}
