import { startOfWeek, addWeeks, isBefore } from 'date-fns'
import { todayKey, toKey, fromKey, daysBetween, currentWeekKeys } from './dateUtils'

/** Is this habit a "X times per week" habit? */
export function isWeekly(habit) {
  return typeof habit.frequency === 'object' && habit.frequency !== null
}

export function weeklyTarget(habit) {
  return isWeekly(habit) ? Math.max(1, habit.frequency.perWeek || 1) : 7
}

function completionSet(habit) {
  return new Set(habit.completions || [])
}

/** Has the habit been completed today? */
export function isDoneToday(habit) {
  return completionSet(habit).has(todayKey())
}

/* -------------------------------------------------------------------------- */
/* Daily streaks                                                              */
/* -------------------------------------------------------------------------- */

function dailyCurrentStreak(set) {
  if (set.size === 0) return 0
  const today = todayKey()
  // Streak stays alive if today is done, or (today not done) but yesterday is.
  let cursor = fromKey(today)
  if (!set.has(today)) {
    cursor = new Date(cursor)
    cursor.setDate(cursor.getDate() - 1) // start from yesterday
  }
  let streak = 0
  while (set.has(toKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

function dailyLongestStreak(set) {
  if (set.size === 0) return 0
  const keys = [...set].sort()
  let longest = 1
  let run = 1
  for (let i = 1; i < keys.length; i++) {
    if (daysBetween(keys[i], keys[i - 1]) === 1) {
      run += 1
    } else {
      run = 1
    }
    if (run > longest) longest = run
  }
  return longest
}

/* -------------------------------------------------------------------------- */
/* Weekly (X per week) streaks — measured in weeks                            */
/* -------------------------------------------------------------------------- */

function weekId(dateOrKey) {
  const d = typeof dateOrKey === 'string' ? fromKey(dateOrKey) : dateOrKey
  return toKey(startOfWeek(d, { weekStartsOn: 1 }))
}

/** Map of weekId -> number of completions that week. */
function weeklyCounts(set) {
  const counts = new Map()
  for (const key of set) {
    const id = weekId(key)
    counts.set(id, (counts.get(id) || 0) + 1)
  }
  return counts
}

function weeklyLongestStreak(set, target) {
  const counts = weeklyCounts(set)
  const weeks = [...counts.keys()].sort()
  if (weeks.length === 0) return 0
  let longest = 0
  let run = 0
  let prev = null
  for (const w of weeks) {
    const met = counts.get(w) >= target
    if (!met) {
      run = 0
      prev = w
      continue
    }
    if (prev !== null && daysBetween(w, prev) === 7 && counts.get(prev) >= target) {
      run += 1
    } else {
      run = 1
    }
    if (run > longest) longest = run
    prev = w
  }
  return longest
}

function weeklyCurrentStreak(set, target) {
  const counts = weeklyCounts(set)
  const thisWeek = weekId(new Date())
  let streak = 0
  let cursor = startOfWeek(new Date(), { weekStartsOn: 1 })

  // If current week not yet met, it doesn't break the streak — skip it.
  if ((counts.get(thisWeek) || 0) < target) {
    cursor = addWeeks(cursor, -1)
  }
  while ((counts.get(weekId(cursor)) || 0) >= target) {
    streak += 1
    cursor = addWeeks(cursor, -1)
  }
  return streak
}

/* -------------------------------------------------------------------------- */
/* Public API                                                                 */
/* -------------------------------------------------------------------------- */

export function currentStreak(habit) {
  const set = completionSet(habit)
  if (isWeekly(habit)) return weeklyCurrentStreak(set, weeklyTarget(habit))
  return dailyCurrentStreak(set)
}

export function longestStreak(habit) {
  const set = completionSet(habit)
  if (isWeekly(habit)) return weeklyLongestStreak(set, weeklyTarget(habit))
  return dailyLongestStreak(set)
}

/** i18n key for the streak unit ('unit.day' or 'unit.week'). */
export function streakUnit(habit) {
  return isWeekly(habit) ? 'unit.week' : 'unit.day'
}

/** Progress this week as { done, target, ratio } for the weekly ring. */
export function weekProgress(habit) {
  const set = completionSet(habit)
  const weekKeys = currentWeekKeys()
  const done = weekKeys.filter((k) => set.has(k)).length
  const target = isWeekly(habit) ? weeklyTarget(habit) : 7
  return { done, target, ratio: Math.min(1, done / target) }
}

/**
 * Completion rate (0..1) over the last `days` days for the heatmap window.
 * Daily habits: completed days / window. Weekly habits: normalised against
 * the proportional target for the window.
 */
export function completionRate(habit, days = 30) {
  const set = completionSet(habit)
  let from = fromKey(todayKey())
  from = new Date(from)
  from.setDate(from.getDate() - (days - 1))
  let count = 0
  const cursor = new Date(from)
  for (let i = 0; i < days; i++) {
    if (set.has(toKey(cursor)) && !isBefore(cursor, fromKey(habit.createdAt.slice(0, 10)))) {
      count += 1
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  const target = isWeekly(habit)
    ? (weeklyTarget(habit) / 7) * days
    : days
  return target > 0 ? Math.min(1, count / target) : 0
}

/** Total number of completions across all time. */
export function totalCompletions(habit) {
  return (habit.completions || []).length
}
