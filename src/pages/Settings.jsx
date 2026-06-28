import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, Download, Upload, Trash2, Bell, Heart, Languages } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { useT } from '../hooks/useT'
import { LANGUAGES } from '../lib/i18n'
import { exportData, importData } from '../lib/storage'
import Card from '../components/Card'
import Button from '../components/Button'
import BottomSheet from '../components/BottomSheet'

function Row({ icon: Icon, title, desc, children, color = '#845EF7' }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="flex items-center gap-3">
        <div
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
          style={{ background: `${color}1A`, color }}
        >
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <p className="font-semibold">{title}</p>
          {desc && <p className="text-xs text-ink/55 dark:text-white/55">{desc}</p>}
        </div>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ on, onClick }) {
  return (
    <button
      onClick={onClick}
      role="switch"
      aria-checked={on}
      className={`relative h-7 w-12 rounded-full transition-colors ${
        on ? 'bg-sunset' : 'bg-black/15 dark:bg-white/20'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="absolute top-1 h-5 w-5 rounded-full bg-white shadow"
        style={{ left: on ? 'calc(100% - 1.5rem)' : '0.25rem' }}
      />
    </button>
  )
}

export default function Settings() {
  const { settings, toggleTheme, setReminderTime, setLanguage, resetEverything, replaceAll } =
    useStore()
  const { t } = useT()
  const fileRef = useRef(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [toast, setToast] = useState('')

  const isDark = settings.theme === 'dark'

  function flash(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }

  async function handleExport() {
    const data = await exportData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `streaky-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    flash(t('toast.exported'))
  }

  async function handleImport(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const payload = JSON.parse(text)
      await importData(payload)
      replaceAll(payload.habits, payload.settings)
      flash(t('toast.imported'))
    } catch (err) {
      flash(t('toast.importFail'))
    } finally {
      e.target.value = ''
    }
  }

  async function handleReminder() {
    if (!('Notification' in window)) {
      flash(t('toast.notifNoSupport'))
      return
    }
    if (Notification.permission === 'granted') {
      setReminderTime(settings.reminderTime || '20:00')
      new Notification('Streaky', { body: t('notif.reminderReady') })
      flash(t('toast.reminderOn'))
      return
    }
    const perm = await Notification.requestPermission()
    if (perm === 'granted') {
      setReminderTime(settings.reminderTime || '20:00')
      new Notification('Streaky', { body: t('notif.reminderActive') })
      flash(t('toast.reminderOn'))
    } else {
      flash(t('toast.permissionDenied'))
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{t('settings.title')}</h1>

      {/* Appearance */}
      <Card className="divide-y divide-black/5 py-1 dark:divide-white/5">
        <Row icon={Languages} title={t('settings.language')} desc={t('settings.languageDesc')} color="#4DABF7">
          <div className="flex rounded-full bg-black/5 p-1 dark:bg-white/10">
            {LANGUAGES.map((l) => {
              const active = settings.language === l.code
              return (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                    active ? 'bg-white text-ink shadow dark:bg-coral dark:text-white' : 'text-ink/55 dark:text-white/55'
                  }`}
                >
                  {l.flag} {l.code.toUpperCase()}
                </button>
              )
            })}
          </div>
        </Row>
        <Row
          icon={isDark ? Moon : Sun}
          title={t('settings.darkMode')}
          desc={t('settings.darkModeDesc')}
          color="#845EF7"
        >
          <Toggle on={isDark} onClick={toggleTheme} />
        </Row>
        <Row
          icon={Bell}
          title={t('settings.reminder')}
          desc={t('settings.reminderDesc')}
          color="#FF8A3D"
        >
          <div className="flex items-center gap-2">
            <input
              type="time"
              value={settings.reminderTime || ''}
              onChange={(e) => setReminderTime(e.target.value)}
              className="rounded-xl border-2 border-black/10 bg-transparent px-2 py-1 text-sm dark:border-white/10"
            />
            <Button variant="soft" onClick={handleReminder} className="px-3 py-2 text-sm">
              {t('settings.allow')}
            </Button>
          </div>
        </Row>
      </Card>

      {/* Data */}
      <Card className="divide-y divide-black/5 py-1 dark:divide-white/5">
        <Row icon={Download} title={t('settings.export')} desc={t('settings.exportDesc')} color="#51CF66">
          <Button variant="soft" onClick={handleExport} className="px-4 py-2 text-sm">
            {t('settings.exportBtn')}
          </Button>
        </Row>
        <Row icon={Upload} title={t('settings.import')} desc={t('settings.importDesc')} color="#22B8CF">
          <Button
            variant="soft"
            onClick={() => fileRef.current?.click()}
            className="px-4 py-2 text-sm"
          >
            {t('settings.importBtn')}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            className="hidden"
          />
        </Row>
        <Row icon={Trash2} title={t('settings.reset')} desc={t('settings.resetDesc')} color="#FF6B6B">
          <Button variant="danger" onClick={() => setConfirmReset(true)} className="px-4 py-2 text-sm">
            {t('settings.resetBtn')}
          </Button>
        </Row>
      </Card>

      <p className="flex items-center justify-center gap-1.5 pt-2 text-center text-xs text-ink/40 dark:text-white/40">
        {t('settings.footerPre')} <Heart size={12} className="text-coral" fill="#FF6B6B" /> {t('settings.footerPost')}
      </p>

      {/* Reset confirm */}
      <BottomSheet open={confirmReset} onClose={() => setConfirmReset(false)} title={t('settings.resetConfirmTitle')}>
        <p className="text-sm text-ink/65 dark:text-white/65">{t('settings.resetConfirmBody')}</p>
        <div className="mt-5 flex gap-2">
          <Button variant="ghost" onClick={() => setConfirmReset(false)} className="flex-1">
            {t('settings.cancel')}
          </Button>
          <Button
            variant="danger"
            onClick={async () => {
              await resetEverything()
              setConfirmReset(false)
              flash(t('toast.resetDone'))
            }}
            className="flex-1"
          >
            {t('settings.confirmDelete')}
          </Button>
        </div>
      </BottomSheet>

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lift dark:bg-white dark:text-ink"
        >
          {toast}
        </motion.div>
      )}
    </div>
  )
}
