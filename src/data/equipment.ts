export interface EquipmentLocation {
  lat: number
  lng: number
  city: string
  park: string
}

export interface Equipment {
  id: string
  name: string
  type: string
  location: EquipmentLocation
  description: string
}

export const equipmentMap: Record<string, Equipment> = {
  'riverside-pull-up-station': {
    id: 'riverside-pull-up-station',
    name: 'Riverside Pull-Up Station',
    type: 'pull_up_bar',
    location: {
      lat: 51.5074,
      lng: -0.1278,
      city: 'London',
      park: 'Thames Riverside Park',
    },
    description:
      'Outdoor calisthenics rig with pull-up bar, dip station, and leg raise handles.',
  },
  'park-dip-station': {
    id: 'park-dip-station',
    name: 'Park Dip Station',
    type: 'dip_station',
    location: {
      lat: 51.5098,
      lng: -0.118,
      city: 'London',
      park: 'Greenwich Park',
    },
    description:
      'Parallel bars and dip station with adjacent push-up area and sprint lane.',
  },
}

export const defaultEquipmentId = 'riverside-pull-up-station'

export function getEquipment(id: string): Equipment {
  return equipmentMap[id] ?? equipmentMap[defaultEquipmentId]
}
