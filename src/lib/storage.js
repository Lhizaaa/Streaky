import localforage from 'localforage'

localforage.config({
  name: 'streaky',
  storeName: 'streaky_store',
  description: 'Streaky habit tracker local data',
})

const HABITS_KEY = 'habits'
const SETTINGS_KEY = 'settings'

export const DEFAULT_SETTINGS = {
  theme: 'light',
  language: 'en',
  reminderTime: '',
}

export async function loadHabits() {
  const habits = await localforage.getItem(HABITS_KEY)
  return Array.isArray(habits) ? habits : []
}

export async function saveHabits(habits) {
  await localforage.setItem(HABITS_KEY, habits)
  return habits
}

export async function loadSettings() {
  const settings = await localforage.getItem(SETTINGS_KEY)
  return { ...DEFAULT_SETTINGS, ...(settings || {}) }
}

export async function saveSettings(settings) {
  await localforage.setItem(SETTINGS_KEY, settings)
  return settings
}

export async function clearAll() {
  await localforage.removeItem(HABITS_KEY)
  await localforage.removeItem(SETTINGS_KEY)
}

/** Export the whole store as a JSON-serialisable object. */
export async function exportData() {
  const [habits, settings] = await Promise.all([loadHabits(), loadSettings()])
  return {
    app: 'streaky',
    version: 1,
    exportedAt: new Date().toISOString(),
    habits,
    settings,
  }
}

/** Import data previously produced by exportData. Returns the imported habits. */
export async function importData(payload) {
  if (!payload || payload.app !== 'streaky' || !Array.isArray(payload.habits)) {
    throw new Error('File tidak valid atau bukan data Streaky.')
  }
  await saveHabits(payload.habits)
  if (payload.settings) {
    await saveSettings({ ...DEFAULT_SETTINGS, ...payload.settings })
  }
  return payload.habits
}
