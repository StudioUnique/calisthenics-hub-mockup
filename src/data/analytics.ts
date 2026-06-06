export interface AnalyticsKpis {
  totalScans: number
  sessionsToday: number
  avgSessionDuration: string
  registeredUsers: number
}

export interface ServiceBreakdown {
  service: string
  percentage: number
  color: string
}

export interface Demographics {
  avgAge: number
  avgWeight: number
  avgHeight: number
  genderSplit: { label: string; value: number }[]
  ageBuckets: { range: string; count: number }[]
  fitnessLevels: { level: string; count: number }[]
}

export interface DailyScan {
  date: string
  scans: number
}

export interface PeakHour {
  hour: string
  sessions: number
}

export interface SessionDuration {
  range: string
  count: number
}

export interface EquipmentStat {
  id: string
  name: string
  location: string
  type: string
  scans: number
  avgUserAge: number
}

export interface ActivityEvent {
  id: string
  timestamp: string
  event: string
  equipment: string
  detail: string
}

export interface AnalyticsData {
  kpis: AnalyticsKpis
  serviceBreakdown: ServiceBreakdown[]
  demographics: Demographics
  dailyScans: DailyScan[]
  peakHours: PeakHour[]
  sessionDurations: SessionDuration[]
  equipmentStats: EquipmentStat[]
  recentActivity: ActivityEvent[]
}

function generateDailyScans(): DailyScan[] {
  const scans: DailyScan[] = []
  const base = new Date('2026-06-06')
  for (let i = 29; i >= 0; i--) {
    const d = new Date(base)
    d.setDate(d.getDate() - i)
    scans.push({
      date: d.toISOString().slice(0, 10),
      scans: Math.floor(25 + Math.random() * 35 + (i % 7 === 0 || i % 7 === 6 ? 15 : 0)),
    })
  }
  return scans
}

export const analyticsData: AnalyticsData = {
  kpis: {
    totalScans: 1284,
    sessionsToday: 47,
    avgSessionDuration: '4m 12s',
    registeredUsers: 312,
  },
  serviceBreakdown: [
    { service: 'Explore', percentage: 38, color: '#1B7F6E' },
    { service: 'Workout', percentage: 27, color: '#2A9D8F' },
    { service: 'Weather', percentage: 21, color: '#F4A261' },
    { service: 'Nutrition', percentage: 14, color: '#E76F51' },
  ],
  demographics: {
    avgAge: 34.2,
    avgWeight: 72.4,
    avgHeight: 172,
    genderSplit: [
      { label: 'Male', value: 58 },
      { label: 'Female', value: 38 },
      { label: 'Other', value: 4 },
    ],
    ageBuckets: [
      { range: '18–24', count: 42 },
      { range: '25–34', count: 98 },
      { range: '35–44', count: 76 },
      { range: '45–54', count: 54 },
      { range: '55+', count: 42 },
    ],
    fitnessLevels: [
      { level: 'Beginner', count: 38 },
      { level: 'Intermediate', count: 45 },
      { level: 'Advanced', count: 17 },
    ],
  },
  dailyScans: generateDailyScans(),
  peakHours: [
    { hour: '6am', sessions: 12 },
    { hour: '7am', sessions: 28 },
    { hour: '8am', sessions: 35 },
    { hour: '9am', sessions: 22 },
    { hour: '10am', sessions: 18 },
    { hour: '11am', sessions: 14 },
    { hour: '12pm', sessions: 32 },
    { hour: '1pm', sessions: 24 },
    { hour: '2pm', sessions: 16 },
    { hour: '3pm', sessions: 14 },
    { hour: '4pm', sessions: 20 },
    { hour: '5pm', sessions: 38 },
    { hour: '6pm', sessions: 45 },
    { hour: '7pm', sessions: 36 },
    { hour: '8pm', sessions: 18 },
  ],
  sessionDurations: [
    { range: '< 2 min', count: 18 },
    { range: '2–4 min', count: 42 },
    { range: '4–6 min', count: 35 },
    { range: '6–10 min', count: 22 },
    { range: '> 10 min', count: 12 },
  ],
  equipmentStats: [
    { id: 'riverside-pull-up-station', name: 'Riverside Pull-Up Station', location: 'Thames Riverside Park', type: 'Pull-up bar', scans: 487, avgUserAge: 32.1 },
    { id: 'park-dip-station', name: 'Park Dip Station', location: 'Greenwich Park', type: 'Dip station', scans: 312, avgUserAge: 35.8 },
    { id: 'canal-fitness-rig', name: 'Canal Fitness Rig', location: 'Regent\'s Canal', type: 'Multi-rig', scans: 245, avgUserAge: 29.4 },
    { id: 'heath-parallettes', name: 'Heath Parallettes', location: 'Hampstead Heath', type: 'Parallettes', scans: 156, avgUserAge: 36.2 },
    { id: 'southbank-bars', name: 'Southbank Bars', location: 'Southbank', type: 'Pull-up bar', scans: 84, avgUserAge: 31.0 },
  ],
  recentActivity: [
    { id: '1', timestamp: '2 min ago', event: 'scan', equipment: 'Riverside Pull-Up Station', detail: 'QR code scanned' },
    { id: '2', timestamp: '5 min ago', event: 'service_open', equipment: 'Riverside Pull-Up Station', detail: 'Opened Weather forecast' },
    { id: '3', timestamp: '8 min ago', event: 'profile_complete', equipment: 'Park Dip Station', detail: 'User completed body profile' },
    { id: '4', timestamp: '12 min ago', event: 'program_generated', equipment: 'Park Dip Station', detail: 'Generated muscle-building circuit' },
    { id: '5', timestamp: '15 min ago', event: 'service_open', equipment: 'Riverside Pull-Up Station', detail: 'Opened Explore surroundings' },
    { id: '6', timestamp: '18 min ago', event: 'scan', equipment: 'Canal Fitness Rig', detail: 'QR code scanned' },
    { id: '7', timestamp: '22 min ago', event: 'service_open', equipment: 'Canal Fitness Rig', detail: 'Opened Nutrition tips' },
    { id: '8', timestamp: '28 min ago', event: 'service_open', equipment: 'Heath Parallettes', detail: 'Opened Workout program' },
    { id: '9', timestamp: '35 min ago', event: 'scan', equipment: 'Southbank Bars', detail: 'QR code scanned' },
    { id: '10', timestamp: '41 min ago', event: 'program_generated', equipment: 'Riverside Pull-Up Station', detail: 'Generated endurance circuit' },
  ],
}
