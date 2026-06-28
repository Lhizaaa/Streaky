import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react'
import {
  loadHabits,
  saveHabits,
  loadSettings,
  saveSettings,
  clearAll,
  DEFAULT_SETTINGS,
} from '../lib/storage'
import { todayKey } from '../lib/dateUtils'

const StoreContext = createContext(null)

function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `h_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

export function StoreProvider({ children }) {
  const [habits, setHabits] = useState([])
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [ready, setReady] = useState(false)

  // Initial load from IndexedDB.
  useEffect(() => {
    let active = true
    Promise.all([loadHabits(), loadSettings()]).then(([h, s]) => {
      if (!active) return
      setHabits(h)
      setSettings(s)
      setReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  // Persist habits whenever they change (after initial load).
  useEffect(() => {
    if (ready) saveHabits(habits)
  }, [habits, ready])

  // Persist settings + reflect theme on <html>.
  useEffect(() => {
    if (ready) saveSettings(settings)
    const root = document.documentElement
    if (settings.theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', settings.theme === 'dark' ? '#16121F' : '#FF6B6B')
    root.lang = settings.language || 'en'
  }, [settings, ready])

  const addHabit = useCallback((data) => {
    const habit = {
      id: uid(),
      name: data.name.trim(),
      emoji: data.emoji || '✨',
      color: data.color || '#FF8A3D',
      frequency: data.frequency || 'daily',
      createdAt: new Date().toISOString(),
      completions: [],
    }
    setHabits((prev) => [...prev, habit])
    return habit
  }, [])

  const updateHabit = useCallback((id, patch) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...patch } : h)),
    )
  }, [])

  const removeHabit = useCallback((id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id))
  }, [])

  /** Toggle today's completion. Returns true if it became completed. */
  const toggleToday = useCallback((id) => {
    const key = todayKey()
    let nowDone = false
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h
        const has = h.completions.includes(key)
        nowDone = !has
        return {
          ...h,
          completions: has
            ? h.completions.filter((d) => d !== key)
            : [...h.completions, key].sort(),
        }
      }),
    )
    return nowDone
  }, [])

  /** Toggle completion for an arbitrary date key (used in history view). */
  const toggleDate = useCallback((id, key) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h
        const has = h.completions.includes(key)
        return {
          ...h,
          completions: has
            ? h.completions.filter((d) => d !== key)
            : [...h.completions, key].sort(),
        }
      }),
    )
  }, [])

  const setTheme = useCallback((theme) => {
    setSettings((s) => ({ ...s, theme }))
  }, [])

  const toggleTheme = useCallback(() => {
    setSettings((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))
  }, [])

  const setReminderTime = useCallback((reminderTime) => {
    setSettings((s) => ({ ...s, reminderTime }))
  }, [])

  const setLanguage = useCallback((language) => {
    setSettings((s) => ({ ...s, language }))
  }, [])

  const replaceAll = useCallback((nextHabits, nextSettings) => {
    setHabits(Array.isArray(nextHabits) ? nextHabits : [])
    if (nextSettings) setSettings({ ...DEFAULT_SETTINGS, ...nextSettings })
  }, [])

  const resetEverything = useCallback(async () => {
    await clearAll()
    setHabits([])
    setSettings(DEFAULT_SETTINGS)
  }, [])

  const value = useMemo(
    () => ({
      ready,
      habits,
      settings,
      addHabit,
      updateHabit,
      removeHabit,
      toggleToday,
      toggleDate,
      setTheme,
      toggleTheme,
      setReminderTime,
      setLanguage,
      replaceAll,
      resetEverything,
    }),
    [
      ready,
      habits,
      settings,
      addHabit,
      updateHabit,
      removeHabit,
      toggleToday,
      toggleDate,
      setTheme,
      toggleTheme,
      setReminderTime,
      setLanguage,
      replaceAll,
      resetEverything,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function useHabits() {
  const { habits, addHabit, updateHabit, removeHabit, toggleToday, toggleDate } = useStore()
  return { habits, addHabit, updateHabit, removeHabit, toggleToday, toggleDate }
}

export function useSettings() {
  const { settings, setTheme, toggleTheme, setReminderTime, setLanguage } = useStore()
  return { settings, setTheme, toggleTheme, setReminderTime, setLanguage }
}
