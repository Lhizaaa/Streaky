import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Flame, CheckCircle2, Trophy, CalendarDays } from 'lucide-react'
import { startOfWeek, addWeeks, addDays } from 'date-fns'
import { useHabits } from '../hooks/useStore'
import { useT } from '../hooks/useT'
import { toKey } from '../lib/dateUtils'
import {
  currentStreak,
  longestStreak,
  totalCompletions,
  completionRate,
  streakUnit,
} from '../lib/streakLogic'
import Card from '../components/Card'
import Heatmap from '../components/Heatmap'
import CompletionChart from '../features/stats/CompletionChart'
import StreakFlame from '../components/StreakFlame'
import EmptyState from '../components/EmptyState'

function weeklyChartData(habit, nowLabel, weeks = 8) {
  const set = new Set(habit.completions || [])
  const thisWeekStart = startOfWeek(new Date(), { weekStartsOn: 1 })
  const data = []
  for (let i = weeks - 1; i >= 0; i--) {
    const start = addWeeks(thisWeekStart, -i)
    let count = 0
    for (let d = 0; d < 7; d++) {
      if (set.has(toKey(addDays(start, d)))) count += 1
    }
    data.push({ label: i === 0 ? nowLabel : `-${i}`, value: count })
  }
  return data
}

function SummaryCard({ icon: Icon, label, value, color }) {
  return (
    <Card className="flex items-center gap-3 p-4">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl"
        style={{ background: `${color}1A`, color }}
      >
        <Icon size={22} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-extrabold leading-tight">{value}</p>
        <p className="truncate text-xs font-medium text-ink/55 dark:text-white/55">{label}</p>
      </div>
    </Card>
  )
}

export default function Stats() {
  const { habits } = useHabits()
  const { t } = useT()

  const totals = useMemo(() => {
    const done = habits.reduce((s, h) => s + totalCompletions(h), 0)
    const bestAllTime = habits.reduce((m, h) => Math.max(m, longestStreak(h)), 0)
    const bestCurrent = habits.reduce((m, h) => Math.max(m, currentStreak(h)), 0)
    return { done, bestAllTime, bestCurrent }
  }, [habits])

  if (habits.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold sm:text-3xl">{t('stats.title')}</h1>
        <EmptyState
          emoji="📊"
          title={t('stats.emptyTitle')}
          subtitle={t('stats.emptySubtitle')}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{t('stats.title')}</h1>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <SummaryCard icon={CheckCircle2} label={t('stats.totalDone')} value={totals.done} color="#51CF66" />
        <SummaryCard icon={Trophy} label={t('stats.recordStreak')} value={totals.bestAllTime} color="#FFD43B" />
        <SummaryCard
          icon={Flame}
          label={t('stats.bestActive')}
          value={totals.bestCurrent}
          color="#FF8A3D"
        />
      </div>

      {/* Per habit */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {habits.map((habit, idx) => {
          const cur = currentStreak(habit)
          const best = longestStreak(habit)
          const rate = Math.round(completionRate(habit, 30) * 100)
          return (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="grid h-11 w-11 place-items-center rounded-2xl text-xl"
                      style={{ background: `${habit.color}1A` }}
                    >
                      {habit.emoji}
                    </div>
                    <div>
                      <h3 className="font-bold">{habit.name}</h3>
                      <p className="text-xs font-medium text-ink/50 dark:text-white/50">
                        {t('stats.habitMeta', { n: best, unit: t(streakUnit(habit)), pct: rate })}
                      </p>
                    </div>
                  </div>
                  <StreakFlame count={cur} unit={t(streakUnit(habit))} size="sm" />
                </div>

                {/* Weekly chart */}
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink/55 dark:text-white/55">
                    <CalendarDays size={14} /> {t('stats.last8weeks')}
                  </p>
                  <CompletionChart
                    data={weeklyChartData(habit, t('stats.chartThis'))}
                    color={habit.color}
                    suffix={t('stats.chartSuffix')}
                  />
                </div>

                {/* Heatmap */}
                <div>
                  <p className="mb-2 text-xs font-semibold text-ink/55 dark:text-white/55">
                    {t('stats.historyTitle')}
                  </p>
                  <Heatmap completions={habit.completions} color={habit.color} />
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
