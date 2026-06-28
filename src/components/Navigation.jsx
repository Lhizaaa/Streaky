import { motion } from 'framer-motion'
import { Home, BarChart3, Settings as SettingsIcon, Flame } from 'lucide-react'
import { useT } from '../hooks/useT'

const TABS = [
  { id: 'dashboard', labelKey: 'nav.home', icon: Home },
  { id: 'stats', labelKey: 'nav.stats', icon: BarChart3 },
  { id: 'settings', labelKey: 'nav.settings', icon: SettingsIcon },
]

/** Bottom tab bar (mobile) + left sidebar (desktop). */
export default function Navigation({ active, onChange }) {
  const { t } = useT()
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-full w-60 flex-col border-r border-black/5 bg-white/60 px-4 py-7 backdrop-blur-md dark:border-white/5 dark:bg-[#1C1628]/60 lg:flex">
        <div className="mb-8 flex items-center gap-2.5 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-sunset text-white shadow-soft-coral">
            <Flame size={22} fill="#fff" />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none">Streaky</p>
            <p className="text-[11px] font-medium text-ink/45 dark:text-white/45">
              {t('tagline')}
            </p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {TABS.map((tab) => {
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 text-left font-semibold transition ${
                  isActive
                    ? 'text-coral'
                    : 'text-ink/55 hover:bg-black/5 dark:text-white/55 dark:hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-2xl bg-coral/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <tab.icon size={20} />
                {t(tab.labelKey)}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Mobile bottom tabs */}
      <nav className="fixed bottom-0 left-0 z-40 w-full border-t border-black/5 bg-white/80 backdrop-blur-lg dark:border-white/5 dark:bg-[#1C1628]/85 lg:hidden safe-bottom">
        <div className="mx-auto flex max-w-md items-stretch justify-around px-2 py-1.5">
          {TABS.map((tab) => {
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className="relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2"
                aria-label={t(tab.labelKey)}
              >
                <motion.div
                  animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -1 : 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  className={isActive ? 'text-coral' : 'text-ink/45 dark:text-white/45'}
                >
                  <tab.icon size={23} fill={isActive ? 'currentColor' : 'none'} strokeWidth={isActive ? 2 : 2} />
                </motion.div>
                <span
                  className={`text-[10px] font-semibold ${
                    isActive ? 'text-coral' : 'text-ink/45 dark:text-white/45'
                  }`}
                >
                  {t(tab.labelKey)}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
