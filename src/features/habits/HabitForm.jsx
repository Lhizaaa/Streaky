import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Check } from 'lucide-react'
import Button from '../../components/Button'
import { useT } from '../../hooks/useT'
import { ACCENT_COLORS, EMOJI_CHOICES } from '../../lib/constants'
import { isWeekly } from '../../lib/streakLogic'

/**
 * Add/Edit form for a habit. Controlled, returns data via onSubmit.
 * Pass `habit` to edit; omit to create.
 */
export default function HabitForm({ habit, onSubmit, onDelete }) {
  const { t } = useT()
  const editing = Boolean(habit)
  const [name, setName] = useState(habit?.name || '')
  const [emoji, setEmoji] = useState(habit?.emoji || '🔥')
  const [color, setColor] = useState(habit?.color || ACCENT_COLORS[0])
  const [freqMode, setFreqMode] = useState(
    habit && isWeekly(habit) ? 'weekly' : 'daily',
  )
  const [perWeek, setPerWeek] = useState(
    habit && isWeekly(habit) ? habit.frequency.perWeek : 3,
  )
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) {
      setError(t('form.nameError'))
      return
    }
    onSubmit({
      name,
      emoji,
      color,
      frequency: freqMode === 'daily' ? 'daily' : { perWeek: Number(perWeek) },
    })
  }

  const fieldLabel = 'mb-2.5 block text-xs font-bold uppercase tracking-wide text-ink/45 dark:text-white/45'
  const freqSummary =
    freqMode === 'daily' ? t('form.daily') : t('form.perWeekValue', { n: perWeek })

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Live preview */}
      <div
        className="flex items-center gap-3.5 rounded-3xl p-3.5 transition-colors"
        style={{ background: `${color}14` }}
      >
        <motion.div
          key={emoji}
          initial={{ scale: 0.6, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 16 }}
          className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl"
          style={{ background: `${color}26` }}
        >
          {emoji}
        </motion.div>
        <div className="min-w-0">
          <p
            className={`truncate text-lg font-extrabold ${
              name.trim() ? '' : 'text-ink/35 dark:text-white/35'
            }`}
          >
            {name.trim() || t('form.namePlaceholder')}
          </p>
          <p className="text-sm font-bold" style={{ color }}>
            {freqSummary}
          </p>
        </div>
      </div>

      {/* Name */}
      <div>
        <label className={fieldLabel} htmlFor="habit-name">
          {t('form.nameLabel')}
        </label>
        <input
          id="habit-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setError('')
          }}
          placeholder={t('form.namePlaceholder')}
          maxLength={40}
          className="w-full rounded-2xl border-2 border-black/10 bg-cream/60 px-4 py-3 text-base outline-none transition focus:border-coral focus:bg-white dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10"
          autoComplete="off"
        />
        {error && <p className="mt-1.5 text-sm font-medium text-coral">{error}</p>}
      </div>

      {/* Emoji */}
      <div>
        <span className={fieldLabel}>{t('form.icon')}</span>
        <div className="grid grid-cols-6 gap-2">
          {EMOJI_CHOICES.map((e, i) => {
            const selected = emoji === e
            return (
              <motion.button
                key={`${e}-${i}`}
                type="button"
                onClick={() => setEmoji(e)}
                whileTap={{ scale: 0.88 }}
                className={`grid aspect-square place-items-center rounded-2xl text-2xl transition-colors ${
                  selected ? '' : 'bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/5 dark:hover:bg-white/10'
                }`}
                style={
                  selected
                    ? { background: `${color}24`, boxShadow: `inset 0 0 0 2px ${color}` }
                    : undefined
                }
              >
                {e}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Color */}
      <div>
        <span className={fieldLabel}>{t('form.accentColor')}</span>
        <div className="flex flex-wrap gap-3">
          {ACCENT_COLORS.map((c) => {
            const selected = color === c
            return (
              <motion.button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                aria-label={t('form.colorAria', { c })}
                whileTap={{ scale: 0.85 }}
                animate={{ scale: selected ? 1.12 : 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="grid h-9 w-9 place-items-center rounded-full"
                style={{
                  background: c,
                  boxShadow: selected ? `0 0 0 3px ${c}55, 0 6px 14px -4px ${c}99` : 'none',
                }}
              >
                {selected && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-white"
                  >
                    <Check size={18} strokeWidth={3.5} />
                  </motion.span>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Frequency */}
      <div>
        <span className={fieldLabel}>{t('form.frequency')}</span>
        <div className="flex gap-1 rounded-2xl bg-black/5 p-1 dark:bg-white/5">
          {[
            { id: 'daily', label: t('form.daily') },
            { id: 'weekly', label: t('form.perWeekTab') },
          ].map((opt) => {
            const active = freqMode === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFreqMode(opt.id)}
                className="relative flex-1 rounded-xl px-4 py-2.5 text-sm font-bold"
              >
                {active && (
                  <motion.span
                    layoutId="freq-active"
                    className="absolute inset-0 rounded-xl bg-sunset shadow-soft-coral"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative ${active ? 'text-white' : 'text-ink/60 dark:text-white/60'}`}>
                  {opt.label}
                </span>
              </button>
            )
          })}
        </div>
        {freqMode === 'weekly' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 flex items-center gap-4"
          >
            <input
              type="range"
              min={1}
              max={7}
              value={perWeek}
              onChange={(e) => setPerWeek(e.target.value)}
              className="flex-1 accent-coral"
              style={{ accentColor: color }}
            />
            <span
              className="grid h-9 min-w-[5.5rem] place-items-center rounded-full px-3 text-sm font-bold text-white"
              style={{ background: color }}
            >
              {t('form.perWeekValue', { n: perWeek })}
            </span>
          </motion.div>
        )}
      </div>

      <div className="flex gap-2 pt-1">
        {editing && (
          <Button type="button" variant="danger" onClick={onDelete} className="px-4">
            <Trash2 size={18} />
          </Button>
        )}
        <Button type="submit" className="flex-1">
          {editing ? t('form.save') : t('form.add')}
        </Button>
      </div>
    </form>
  )
}
