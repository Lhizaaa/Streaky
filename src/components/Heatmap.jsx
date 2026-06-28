import { useMemo } from 'react'
import { startOfWeek, addDays } from 'date-fns'
import { toKey, fromKey, prettyDate, MONTH_LABELS } from '../lib/dateUtils'
import { useT } from '../hooks/useT'

/**
 * GitHub-style contribution heatmap for a single habit.
 * Renders `weeks` columns of 7 days ending today.
 */
export default function Heatmap({ completions = [], color = '#FF8A3D', weeks = 17 }) {
  const { t, lang } = useT()
  const set = useMemo(() => new Set(completions), [completions])

  const columns = useMemo(() => {
    const today = new Date()
    // Start at the Monday of the week `weeks-1` weeks ago.
    const start = addDays(startOfWeek(today, { weekStartsOn: 1 }), -(weeks - 1) * 7)
    const cols = []
    for (let w = 0; w < weeks; w++) {
      const col = []
      for (let d = 0; d < 7; d++) {
        const date = addDays(start, w * 7 + d)
        const key = toKey(date)
        col.push({
          key,
          future: date > today,
          done: set.has(key),
        })
      }
      cols.push(col)
    }
    return cols
  }, [set, weeks])

  const monthLabels = MONTH_LABELS[lang] || MONTH_LABELS.en

  return (
    <div className="overflow-x-auto pb-1">
      <div className="inline-flex gap-1">
        {columns.map((col, i) => {
          const firstReal = col.find((c) => !c.future)
          const month = firstReal ? fromKey(firstReal.key).getMonth() : null
          const prevFirst = i > 0 ? columns[i - 1].find((c) => !c.future) : null
          const prevMonth = prevFirst ? fromKey(prevFirst.key).getMonth() : null
          const showLabel = month !== null && month !== prevMonth
          return (
            <div key={i} className="flex flex-col gap-1">
              <div className="h-3 text-[9px] leading-3 text-ink/40 dark:text-white/40">
                {showLabel ? monthLabels[month] : ''}
              </div>
              {col.map((cell) => (
                <div
                  key={cell.key}
                  title={`${prettyDate(cell.key, lang)}${cell.done ? ' ✓' : ''}`}
                  className="h-3 w-3 rounded-[3px] transition-colors"
                  style={{
                    background: cell.future
                      ? 'transparent'
                      : cell.done
                      ? color
                      : 'var(--hm-empty)',
                  }}
                />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
