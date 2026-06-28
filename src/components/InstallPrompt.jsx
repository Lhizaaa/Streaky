import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { useT } from '../hooks/useT'

const DISMISS_KEY = 'streaky_install_dismissed'

/** Polite "Add to Home Screen" prompt using the beforeinstallprompt event. */
export default function InstallPrompt() {
  const { t } = useT()
  const [deferred, setDeferred] = useState(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY)) return
    const handler = (e) => {
      e.preventDefault()
      setDeferred(e)
      setShow(true)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  function dismiss() {
    setShow(false)
    localStorage.setItem(DISMISS_KEY, '1')
  }

  async function install() {
    if (!deferred) return
    deferred.prompt()
    await deferred.userChoice
    setDeferred(null)
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-sm items-center gap-3 rounded-3xl bg-white p-4 shadow-lift dark:bg-[#221B30] lg:left-64 lg:bottom-6"
        >
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sunset text-white">
            <Download size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">{t('install.title')}</p>
            <p className="text-xs text-ink/55 dark:text-white/55">{t('install.body')}</p>
          </div>
          <button
            onClick={install}
            className="shrink-0 rounded-full bg-sunset px-4 py-2 text-sm font-bold text-white"
          >
            {t('install.action')}
          </button>
          <button
            onClick={dismiss}
            aria-label={t('common.close')}
            className="shrink-0 text-ink/40 dark:text-white/40"
          >
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
