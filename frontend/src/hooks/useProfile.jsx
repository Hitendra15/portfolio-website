import { createContext, useContext } from 'react'
import { siteData } from '../data/siteData'
import { fetchProfile } from '../services/portfolioApi'
import { useApiData } from './useApiData'

const ProfileContext = createContext(siteData.profile)

/** Loads the site profile once and shares it with every component. */
export function ProfileProvider({ children }) {
  const { data } = useApiData(fetchProfile, siteData.profile, 'profile')
  return <ProfileContext.Provider value={data}>{children}</ProfileContext.Provider>
}

export const useProfile = () => useContext(ProfileContext)
