const encoder = new TextEncoder()
const escapeText = (value = '') => String(value).replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,')
const placeLabel = (venue) => typeof venue === 'string' ? venue : [venue?.name, venue?.address, venue?.locality, venue?.road].filter(Boolean).join(', ')
function dateValue(value, label) {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) throw new RangeError(`Invalid calendar ${label}`)
  return date
}
const timestamp = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
function foldLine(line) {
  let result = '', bytes = 0
  for (const character of line) {
    const size = encoder.encode(character).length
    if (bytes + size > 75) { result += '\r\n '; bytes = 1 }
    result += character
    bytes += size
  }
  return result
}

// UTC values are understood consistently by Apple, Google and Outlook calendars.
export function createCalendarEvent(event, now = new Date()) {
  const start = dateValue(event.start, 'start'), end = dateValue(event.end, 'end')
  if (end <= start) throw new RangeError('Calendar end must follow start')
  const identifier = String(event.id || 'event').replace(/[^a-z0-9._-]/gi, '-')
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MA Invitation//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${escapeText(event.uid || `${identifier}-${start.getTime()}@ma-invitation.local`)}`,
    `DTSTAMP:${timestamp(dateValue(now, 'timestamp'))}`, `DTSTART:${timestamp(start)}`, `DTEND:${timestamp(end)}`,
    `SUMMARY:${escapeText(event.title || 'Wedding celebration')}`, `DESCRIPTION:${escapeText(event.description || '')}`,
    `LOCATION:${escapeText(placeLabel(event.location || event.venue))}`, 'STATUS:CONFIRMED', 'TRANSP:OPAQUE', 'END:VEVENT', 'END:VCALENDAR',
  ]
  return `${lines.map(foldLine).join('\r\n')}\r\n`
}

export function downloadCalendar(event) {
  const url = URL.createObjectURL(new Blob([createCalendarEvent(event)], { type: 'text/calendar;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${String(event.id || 'wedding-event').replace(/[^a-z0-9_-]+/gi, '-')}.ics`
  link.hidden = true
  try { document.body.append(link); link.click() }
  finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000) }
}

export function getDirectionsUrl(venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeLabel(venue))}`
}
