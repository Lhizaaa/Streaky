import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Pencil } from 'lucide-react'
import Card from '../../components/Card'
import ProgressRing from '../../components/ProgressRing'
import StreakFlame from '../../components/StreakFlame'
import CheckButton from '../../components/CheckButton'
import { useStreak } from '../../hooks/useStreak'
import { useHabits } from '../../hooks/useStore'
import { useT } from '../../hooks/useT'
import { burstFromElement } from '../../components/confetti'

export default function HabitItem({ habit, onEdit }) {
  const { toggleToday } = useHabits()
  const { t } = useT()
  const streak = useStreak(habit)
  const btnRef = useRef(null)

  function handleToggle() {
    const nowDone = toggleToday(habit.id)
    if (nowDone) burstFromElement(btnRef.current, habit.color)
  }

  return (
    <Card className="flex items-center gap-4">
      {/* Emoji + progress ring */}
      <div className="relative shrink-0">
        <ProgressRing ratio={streak.week.ratio} color={habit.color} size={56} stroke={5}>
          <span className="text-2xl leading-none">{habit.emoji}</span>
        </ProgressRing>
      </div>

      {/* Info */}
      <button
        onClick={() => onEdit(habit)}
        className="min-w-0 flex-1 text-left"
        aria-label={t('habit.editAria', { name: habit.name })}
      >
        <div className="flex items-center gap-1.5">
          <h3 className="truncate text-base font-bold">{habit.name}</h3>
          <Pencil size={13} className="shrink-0 text-ink/25 dark:text-white/25" />
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <StreakFlame count={streak.current} unit={t(streak.unit)} size="sm" />
          <span className="text-xs font-medium text-ink/45 dark:text-white/45">
            {t('habit.weekProgress', { done: streak.week.done, target: streak.week.target })}
          </span>
        </div>
      </button>

      {/* Check */}
      <div ref={btnRef}>
        <CheckButton done={streak.doneToday} color={habit.color} onToggle={handleToggle} />
      </div>
    </Card>
  )
}

export { HabitItem }
