import { useMemo } from 'react'
import {
  currentStreak,
  longestStreak,
  weekProgress,
  isDoneToday,
  streakUnit,
} from '../lib/streakLogic'

/** Derive all streak-related values for a habit (memoised on its completions). */
export function useStreak(habit) {
  return useMemo(() => {
    return {
      current: currentStreak(habit),
      longest: longestStreak(habit),
      week: weekProgress(habit),
      doneToday: isDoneToday(habit),
      unit: streakUnit(habit),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [habit.completions, habit.frequency])
}
