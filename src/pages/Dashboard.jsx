import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Sparkles } from 'lucide-react'
import { useHabits } from '../hooks/useStore'
import { useT } from '../hooks/useT'
import { greetingKey } from '../lib/i18n'
import { isDoneToday, currentStreak } from '../lib/streakLogic'
import HabitList from '../features/habits/HabitList'
import HabitForm from '../features/habits/HabitForm'
import BottomSheet from '../components/BottomSheet'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'

export default function Dashboard() {
  const { habits, addHabit, updateHabit, removeHabit } = useHabits()
  const { t } = useT()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const stats = useMemo(() => {
    const doneToday = habits.filter(isDoneToday).length
    const bestStreak = habits.reduce((m, h) => Math.max(m, currentStreak(h)), 0)
    return { doneToday, total: habits.length, bestStreak }
  }, [habits])

  function openAdd() {
    setEditing(null)
    setSheetOpen(true)
  }
  function openEdit(habit) {
    setEditing(habit)
    setSheetOpen(true)
  }

  function handleSubmit(data) {
    if (editing) updateHabit(editing.id, data)
    else addHabit(data)
    setSheetOpen(false)
  }
  function handleDelete() {
    if (editing) removeHabit(editing.id)
    setSheetOpen(false)
  }

  const allDone = stats.total > 0 && stats.doneToday === stats.total

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-coral">{t(greetingKey())} 👋</p>
          <h1 className="mt-0.5 text-2xl font-extrabold sm:text-3xl">
            {allDone ? t('dashboard.allDone') : t('dashboard.buildStreak')}
          </h1>
          {stats.total > 0 && (
            <p className="mt-1 text-sm text-ink/55 dark:text-white/55">
              {t('dashboard.summary', { done: stats.doneToday, total: stats.total })}
              {stats.bestStreak > 0 && t('dashboard.bestStreak', { n: stats.bestStreak })}
            </p>
          )}
        </div>
        <Button onClick={openAdd} className="hidden sm:inline-flex">
          <Plus size={18} /> {t('dashboard.newHabit')}
        </Button>
      </header>

      {/* Progress banner */}
      {stats.total > 0 && (
        <motion.div
          layout
          className="overflow-hidden rounded-3xl bg-sunset p-5 text-white shadow-soft-coral"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium opacity-90">{t('dashboard.progressToday')}</p>
              <p className="text-3xl font-extrabold">
                {Math.round((stats.doneToday / stats.total) * 100)}%
              </p>
            </div>
            {allDone && (
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-sm font-bold"
              >
                <Sparkles size={16} /> {t('dashboard.nice')}
              </motion.div>
            )}
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/25">
            <motion.div
              className="h-full rounded-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${(stats.doneToday / stats.total) * 100}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
        </motion.div>
      )}

      {/* List */}
      {habits.length === 0 ? (
        <EmptyState
          emoji="🔥"
          title={t('dashboard.emptyTitle')}
          subtitle={t('dashboard.emptySubtitle')}
          action={
            <Button onClick={openAdd} className="mt-2">
              <Plus size={18} /> {t('dashboard.createFirst')}
            </Button>
          }
        />
      ) : (
        <HabitList habits={habits} onEdit={openEdit} />
      )}

      {/* Floating add button (mobile) */}
      <motion.button
        onClick={openAdd}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-sunset text-white shadow-lift sm:hidden"
        aria-label={t('dashboard.addHabitAria')}
      >
        <Plus size={26} />
      </motion.button>

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={editing ? t('dashboard.editHabit') : t('dashboard.newHabit')}
      >
        <HabitForm
          key={editing?.id || 'new'}
          habit={editing}
          onSubmit={handleSubmit}
          onDelete={handleDelete}
        />
      </BottomSheet>
    </div>
  )
}
