import { Navigate, Route, Routes } from 'react-router-dom'
import { defaultEquipmentId } from './data/equipment'
import { AuthProvider } from './context/AuthContext'
import { ProfileProvider } from './context/ProfileContext'
import { AdminLayout } from './components/layout/AdminLayout'
import { LandingPage } from './pages/LandingPage'
import { ExplorePage } from './pages/ExplorePage'
import { ExploreDetailPage } from './pages/ExploreDetailPage'
import { WorkoutPage } from './pages/WorkoutPage'
import { NutritionPage } from './pages/NutritionPage'
import { WeatherPage } from './pages/WeatherPage'
import { OverviewTab } from './pages/admin/OverviewTab'
import { DemographicsTab } from './pages/admin/DemographicsTab'
import { UsageTab } from './pages/admin/UsageTab'
import { EquipmentTab } from './pages/admin/EquipmentTab'

export default function App() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <Routes>
          <Route path="/" element={<Navigate to={`/e/${defaultEquipmentId}`} replace />} />
          <Route path="/e/:equipmentId" element={<LandingPage />} />
          <Route path="/e/:equipmentId/explore" element={<ExplorePage />} />
          <Route path="/e/:equipmentId/explore/:category/:poiId" element={<ExploreDetailPage />} />
          <Route path="/e/:equipmentId/workout" element={<WorkoutPage />} />
          <Route path="/e/:equipmentId/nutrition" element={<NutritionPage />} />
          <Route path="/e/:equipmentId/weather" element={<WeatherPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<OverviewTab />} />
            <Route path="demographics" element={<DemographicsTab />} />
            <Route path="usage" element={<UsageTab />} />
            <Route path="equipment" element={<EquipmentTab />} />
          </Route>
        </Routes>
      </ProfileProvider>
    </AuthProvider>
  )
}
