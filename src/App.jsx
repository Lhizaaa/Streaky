import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame } from 'lucide-react'
import { StoreProvider, useStore } from './hooks/useStore'
import { translate } from './lib/i18n'
import Navigation from './components/Navigation'
import InstallPrompt from './components/InstallPrompt'
import Dashboard from './pages/Dashboard'
import Stats from './pages/Stats'
import Settings from './pages/Settings'

const PAGES = {
  dashboard: Dashboard,
  stats: Stats,
  settings: Settings,
}

/** Best-effort daily reminder using setTimeout while the app is open. */
function useDailyReminder(reminderTime, lang) {
  useEffect(() => {
    if (!reminderTime || !('Notification' in window)) return
    if (Notification.permission !== 'granted') return

    const [h, m] = reminderTime.split(':').map(Number)
    const now = new Date()
    const next = new Date()
    next.setHours(h, m, 0, 0)
    if (next <= now) next.setDate(next.getDate() + 1)

    const timer = setTimeout(() => {
      new Notification(translate(lang, 'notif.reminderDailyTitle'), {
        body: translate(lang, 'notif.reminderDailyBody'),
      })
    }, next - now)

    return () => clearTimeout(timer)
  }, [reminderTime, lang])
}

function Splash() {
  return (
    <div className="grid min-h-screen place-items-center bg-cream dark:bg-[#16121F]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="grid h-16 w-16 place-items-center rounded-3xl bg-sunset text-white shadow-soft-coral"
        >
          <Flame size={34} fill="#fff" />
        </motion.div>
        <p className="text-lg font-extrabold">Streaky</p>
      </motion.div>
    </div>
  )
}

function Shell() {
  const { ready, settings } = useStore()
  const [page, setPage] = useState('dashboard')
  useDailyReminder(settings.reminderTime, settings.language)

  if (!ready) return <Splash />

  const PageComponent = PAGES[page]

  return (
    <div className="min-h-screen lg:pl-60">
      <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-6 lg:pb-10 lg:pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <PageComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation active={page} onChange={setPage} />
      <InstallPrompt />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
