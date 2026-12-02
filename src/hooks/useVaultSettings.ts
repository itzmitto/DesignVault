import { useEffect } from 'react'
import { useStoredState } from './useStoredState'
import type { Theme } from '../components/layout/SiteChrome'

export function useSavedProjects() {
  const [saved, setSaved] = useStoredState<string[]>('designvault:saved', [],
    (value): value is string[] => Array.isArray(value) && value.every((item) => typeof item === 'string'))
  return {
    saved,
    toggleBookmark(id: string) {
      setSaved(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
    },
  }
}

export function useVaultTheme() {
  const [theme, setTheme] = useStoredState<Theme>('designvault:theme', 'light',
    (value): value is Theme => value === 'light' || value === 'dark')
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  return { theme, toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light') }
}
