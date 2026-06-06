import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { UserProfile } from '../data/workouts'

interface ProfileContextValue {
  profile: UserProfile | null
  setProfile: (profile: UserProfile) => void
  clearProfile: () => void
  hasProfile: boolean
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

const STORAGE_KEY = 'calisthenics-hub-profile'

function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as UserProfile) : null
  } catch {
    return null
  }
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(loadProfile)

  const setProfile = useCallback((p: UserProfile) => {
    setProfileState(p)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  }, [])

  const clearProfile = useCallback(() => {
    setProfileState(null)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return (
    <ProfileContext.Provider
      value={{ profile, setProfile, clearProfile, hasProfile: !!profile }}
    >
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
