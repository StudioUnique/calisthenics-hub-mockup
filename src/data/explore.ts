export type ExploreCategory = 'shops' | 'pubs' | 'walks' | 'history'

export interface PointOfInterest {
  id: string
  category: ExploreCategory
  name: string
  distance: string
  rating: number
  hours: string
  shortDescription: string
  fullDescription: string
  address: string
  tips: string[]
  thumbnailColor: string
}

export const categoryLabels: Record<ExploreCategory, string> = {
  shops: 'Shops',
  pubs: 'Pubs',
  walks: 'Walks',
  history: 'History',
}

export const pointsOfInterest: PointOfInterest[] = [
  {
    id: 'greenfuel-smoothie',
    category: 'shops',
    name: 'GreenFuel Smoothie Bar',
    distance: '350 m',
    rating: 4.6,
    hours: 'Mon–Sun 7:00–20:00',
    shortDescription: 'Post-workout smoothies and protein bowls.',
    fullDescription:
      'GreenFuel serves fresh smoothies, acai bowls, and protein shakes made with local ingredients. Popular with runners and outdoor fitness enthusiasts along the Thames path.',
    address: '12 Riverside Walk, London SE1',
    tips: ['Ask for the "Recovery Blend" after training', 'Student discount before 10am'],
    thumbnailColor: '#2A9D8F',
  },
  {
    id: 'runright-sports',
    category: 'shops',
    name: 'RunRight Sports',
    distance: '520 m',
    rating: 4.4,
    hours: 'Mon–Sat 9:00–19:00, Sun 10:00–17:00',
    shortDescription: 'Running gear, resistance bands, and accessories.',
    fullDescription:
      'Specialist sports shop with trail shoes, resistance bands, chalk, and hydration packs. Staff can advise on outdoor training gear for calisthenics.',
    address: '48 Anchor Street, London SE1',
    tips: ['Free gait analysis on Saturdays', '10% off for park fitness users'],
    thumbnailColor: '#1B7F6E',
  },
  {
    id: 'riverside-market',
    category: 'shops',
    name: 'Riverside Market',
    distance: '680 m',
    rating: 4.2,
    hours: 'Sat–Sun 8:00–15:00',
    shortDescription: 'Weekend farmers market with fresh produce.',
    fullDescription:
      'Open-air market with seasonal fruit, whole-grain breads, nuts, and local honey. Ideal for stocking up on healthy snacks after your session.',
    address: 'Thames Path Market Square',
    tips: ['Bring a reusable bag', 'Best selection before 11am'],
    thumbnailColor: '#F4A261',
  },
  {
    id: 'anchor-athlete',
    category: 'pubs',
    name: 'The Anchor & Athlete',
    distance: '420 m',
    rating: 4.5,
    hours: 'Mon–Sun 12:00–23:00',
    shortDescription: 'Pub with outdoor terrace and healthy menu options.',
    fullDescription:
      'Historic riverside pub with a large terrace overlooking the Thames. Offers grilled options, salads, and low-alcohol craft beers. Live sports on weekends.',
    address: '3 Anchor Lane, London SE1',
    tips: ['Terrace fills up after 5pm', 'Ask about the athlete\'s grill plate'],
    thumbnailColor: '#E76F51',
  },
  {
    id: 'millers-rest',
    category: 'pubs',
    name: "Miller's Rest",
    distance: '750 m',
    rating: 4.1,
    hours: 'Mon–Sat 11:00–22:00, Sun 12:00–21:00',
    shortDescription: 'Cosy pub with craft cider and pub classics.',
    fullDescription:
      'Traditional British pub with exposed beams and a quiet garden. Known for Sunday roasts and a selection of local ales.',
    address: '19 Mill Lane, London SE1',
    tips: ['Book ahead on Sundays', 'Garden open until 9pm in summer'],
    thumbnailColor: '#264653',
  },
  {
    id: 'thames-path-loop',
    category: 'walks',
    name: 'Thames Path Loop — 3.2 km',
    distance: 'On site',
    rating: 4.8,
    hours: 'Always open',
    shortDescription: 'Scenic loop along the river with bird watching spots.',
    fullDescription:
      'A flat, paved loop starting from the training station. Passes wetlands, benches, and viewpoints. Suitable for cooldown walks or light jogging.',
    address: 'Starts at Riverside Pull-Up Station',
    tips: ['Best at sunrise', 'Watch for cyclists on shared paths'],
    thumbnailColor: '#1B7F6E',
  },
  {
    id: 'greenwich-park-trail',
    category: 'walks',
    name: 'Greenwich Park Trail — 5.8 km',
    distance: '1.2 km to start',
    rating: 4.7,
    hours: 'Always open',
    shortDescription: 'Hilly trail through parkland with city views.',
    fullDescription:
      'Moderate trail through Greenwich Park with elevation changes. Excellent for endurance training add-ons after calisthenics work.',
    address: 'Greenwich Park South Gate',
    tips: ['Wear trail shoes if wet', 'Observatory viewpoint at the top'],
    thumbnailColor: '#2A9D8F',
  },
  {
    id: 'canal-side-walk',
    category: 'walks',
    name: 'Canal Side Walk — 2.1 km',
    distance: '400 m to start',
    rating: 4.3,
    hours: 'Always open',
    shortDescription: 'Quiet towpath walk away from main traffic.',
    fullDescription:
      'Peaceful canal-side path lined with willows and narrowboats. Flat terrain ideal for recovery walks.',
    address: 'Regent\'s Canal Towpath, Mile 4',
    tips: ['Can be muddy after rain', 'Great for mindfulness cooldowns'],
    thumbnailColor: '#5C736B',
  },
  {
    id: 'pump-house',
    category: 'history',
    name: 'Victorian Riverside Pump House, 1891',
    distance: '280 m',
    rating: 4.6,
    hours: 'Exterior view 24/7, tours Sat 10:00–14:00',
    shortDescription: 'Restored Victorian waterworks with guided tours.',
    fullDescription:
      'Built in 1891 to supply the surrounding district, this Grade II listed pump house features original brickwork and steam-era machinery on display during weekend tours.',
    address: 'Pump House Lane, London SE1',
    tips: ['Free exterior plaques explain the history', 'Combine with Thames Path Loop'],
    thumbnailColor: '#264653',
  },
  {
    id: 'anchor-wharf',
    category: 'history',
    name: 'Anchor Wharf Heritage Site',
    distance: '550 m',
    rating: 4.4,
    hours: 'Always open',
    shortDescription: 'Historic docklands with interpretive panels.',
    fullDescription:
      'Former shipping wharf converted to a public space. Information panels describe 19th-century trade routes and the area\'s industrial past.',
    address: 'Anchor Wharf, London SE1',
    tips: ['Sunset views over the river', 'Photo spot at the old crane'],
    thumbnailColor: '#E76F51',
  },
  {
    id: 'millennium-marker',
    category: 'history',
    name: 'Millennium Mile Marker',
    distance: '150 m',
    rating: 4.0,
    hours: 'Always open',
    shortDescription: 'Stone marker from the 2000 Thames celebration.',
    fullDescription:
      'Installed for the millennium, this carved stone marker notes the distance along the Thames Path and commemorates the river\'s role in London\'s development.',
    address: 'Thames Path, near Station Gate',
    tips: ['Easy stop during your cooldown walk'],
    thumbnailColor: '#F4A261',
  },
  {
    id: 'fitness-garden-plaque',
    category: 'history',
    name: 'Community Fitness Garden Plaque, 2018',
    distance: 'On site',
    rating: 4.2,
    hours: 'Always open',
    shortDescription: 'Plaque commemorating the outdoor gym installation.',
    fullDescription:
      'Marks the 2018 community project that funded this outdoor calisthenics station. Lists local sponsors and the park\'s fitness initiative goals.',
    address: 'Thames Riverside Park, Station Area',
    tips: ['Scan the QR on the plaque — that\'s how you got here!'],
    thumbnailColor: '#1B7F6E',
  },
]

export function getPoisByCategory(category: ExploreCategory): PointOfInterest[] {
  return pointsOfInterest.filter((poi) => poi.category === category)
}

export function getPoi(category: ExploreCategory, poiId: string): PointOfInterest | undefined {
  return pointsOfInterest.find((poi) => poi.category === category && poi.id === poiId)
}
