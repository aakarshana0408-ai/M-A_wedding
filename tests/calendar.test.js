import test from 'node:test'
import assert from 'node:assert/strict'
import { createCalendarEvent, getDirectionsUrl } from '../src/lib/calendar.js'
import { events, wedding } from '../src/config/wedding.js'

const now = new Date('2026-12-02T10:00:00Z')
test('both actual celebrations preserve exact IST times in UTC calendar files', () => {
  const reception = createCalendarEvent(events[0], now), ceremony = createCalendarEvent(events[1], now)
  assert.match(reception, /DTSTART:20270207T123000Z\r\n/)
  assert.match(reception, /DTEND:20270207T153000Z\r\n/)
  assert.match(ceremony, /DTSTART:20270208T003000Z\r\n/)
  assert.match(ceremony, /DTEND:20270208T013000Z\r\n/)
  assert.match(ceremony, /DTSTAMP:20261202T100000Z\r\n/)
})
test('handles UTC date boundaries and rejects invalid intervals', () => {
  const result = createCalendarEvent({ ...events[0], start: '2027-02-08T00:15:00+05:30', end: '2027-02-08T01:15:00+05:30' }, now)
  assert.match(result, /DTSTART:20270207T184500Z\r\n/)
  for (const end of [events[0].start, '2027-02-07T17:59:00+05:30', 'invalid']) assert.throws(() => createCalendarEvent({ ...events[0], end }, now), RangeError)
})
test('escapes text and folds Unicode within 75 UTF-8 octets', () => {
  const title = 'திருமணம் 💛 '.repeat(18)
  const calendar = createCalendarEvent({ ...events[0], title, description: 'A, B; C\\D\r\nNext' }, now)
  const unfolded = calendar.replace(/\r\n[ \t]/g, '')
  assert.ok(unfolded.includes(`SUMMARY:${title}\r\n`))
  assert.ok(unfolded.includes('DESCRIPTION:A\\, B\\; C\\\\D\\nNext\r\n'))
  assert.ok(calendar.endsWith('END:VCALENDAR\r\n'))
  for (const line of calendar.split('\r\n')) assert.ok(Buffer.byteLength(line, 'utf8') <= 75)
})
test('maps search includes the complete supplied venue with no invented coordinates', () => {
  const url = new URL(getDirectionsUrl(wedding.venue))
  assert.equal(url.origin, 'https://www.google.com')
  assert.equal(url.searchParams.get('api'), '1')
  assert.equal(url.searchParams.get('query'), 'SSKR Thirumana Mahal, Velagoundan Pudhur, Omalur, Omalur to Tharamangalam Main Road')
})
