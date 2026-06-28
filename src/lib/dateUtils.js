import {
  format,
  parseISO,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  subDays,
  isSameDay,
  differenceInCalendarDays,
} from 'date-fns'

export const DATE_FMT = 'yyyy-MM-dd'

/** Today as 'yyyy-MM-dd' (local time). */
export function todayKey() {
  return format(new Date(), DATE_FMT)
}

/** Convert a Date to 'yyyy-MM-dd'. */
export function toKey(date) {
  return format(date, DATE_FMT)
}

/** Parse a 'yyyy-MM-dd' key to a Date (local midnight). */
export function fromKey(key) {
  return parseISO(key)
}

/** Array of 'yyyy-MM-dd' for the current week (Mon-Sun). */
export function currentWeekKeys(base = new Date()) {
  const start = startOfWeek(base, { weekStartsOn: 1 })
  const end = endOfWeek(base, { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end }).map(toKey)
}

/** The last `count` days (including today), oldest first, as keys. */
export function lastNDaysKeys(count, base = new Date()) {
  const days = []
  for (let i = count - 1; i >= 0; i--) {
    days.push(toKey(subDays(base, i)))
  }
  return days
}

/** Number of whole calendar days between two keys (a - b). */
export function daysBetween(aKey, bKey) {
  return differenceInCalendarDays(fromKey(aKey), fromKey(bKey))
}

export function isSameDayKey(aKey, bKey) {
  return isSameDay(fromKey(aKey), fromKey(bKey))
}

const DAY_LABELS = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  id: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
}

export const MONTH_LABELS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
}

/** Human label for a date key, e.g. "Mon, 28 Jun". */
export function prettyDate(key, lang = 'en') {
  const d = fromKey(key)
  const days = DAY_LABELS[lang] || DAY_LABELS.en
  const months = MONTH_LABELS[lang] || MONTH_LABELS.en
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`
}
