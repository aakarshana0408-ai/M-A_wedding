import { events, wedding } from '../../config/wedding.js'

/** A Sunday-first month with complete weeks; empty cells are represented by null. */
export function buildMonth({ year, month }) {
  if (!Number.isInteger(year) || year < 1 || year > 9999 || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError('Calendar year and month must describe a valid month')
  }

  // UTC civil dates keep the column positions independent of the guest's timezone.
  const first = new Date(0)
  first.setUTCFullYear(year, month - 1, 1)
  const last = new Date(0)
  last.setUTCFullYear(year, month, 0)
  const leading = first.getUTCDay()
  const length = last.getUTCDate()
  const days = Array.from({ length: Math.ceil((leading + length) / 7) * 7 }, (_, index) => {
    const date = index - leading + 1
    return date > 0 && date <= length ? date : null
  })

  return {
    year,
    month,
    label: new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(first),
    days,
  }
}

function getCivilDate(value) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    year: 'numeric', month: 'numeric', day: 'numeric', timeZone: wedding.timezone,
  }).formatToParts(new Date(value))
  return Object.fromEntries(parts.filter(({ type }) => ['year', 'month', 'day'].includes(type)).map(({ type, value }) => [type, Number(value)]))
}

/** The celebrations' civil dates follow the configured timezone, never the device timezone. */
export function getWeddingCalendar() {
  const date = getCivilDate(wedding.date)
  const reception = events.find(({ id }) => id === 'reception')
  const celebrationDates = [date, ...(reception ? [getCivilDate(reception.start)] : [])]
  const highlightedDays = [...new Set(celebrationDates
    .filter(({ year, month }) => year === date.year && month === date.month)
    .map(({ day }) => day))].sort((a, b) => a - b)
  return { ...buildMonth(date), selectedDay: date.day, highlightedDays }
}

/** Reuse the ceremony's configured times while giving the highlighted date its requested invitation copy. */
export function getWeddingCalendarEvent() {
  const ceremony = events.find(({ id }) => id === 'wedding')
  return {
    ...ceremony,
    id: 'wedding',
    title: `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding`,
    start: wedding.date,
    location: [wedding.venue.name, ...wedding.venue.addressLines.map(line => line.replace(/,$/, ''))].join(', '),
  }
}
