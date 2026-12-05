import test from 'node:test'
import assert from 'node:assert/strict'
import { buildMonth, getWeddingCalendar, getWeddingCalendarEvent } from '../src/components/save-date/calendar.js'
import { createCalendarEvent } from '../src/lib/calendar.js'
import { wedding } from '../src/config/wedding.js'

test('February 2027 begins on Monday and ends on Sunday in a complete Sunday-first grid', () => {
  const calendar = buildMonth({ year: 2027, month: 2 })
  assert.equal(calendar.label, 'February 2027')
  assert.equal(calendar.days.length, 35)
  assert.equal(calendar.days[0], null)
  assert.equal(calendar.days[1], 1)
  assert.equal(calendar.days[7], 7)
  assert.equal(calendar.days[8], 8)
  assert.equal(calendar.days[28], 28)
  assert.deepEqual(calendar.days.filter(Number.isInteger), Array.from({ length: 28 }, (_, index) => index + 1))
  assert.deepEqual(calendar.days.slice(29), Array(6).fill(null))
})

test('the reusable calendar handles leap years, Sunday starts and six-week months', () => {
  assert.equal(buildMonth({ year: 2028, month: 2 }).days.filter(Number.isInteger).length, 29)
  assert.equal(buildMonth({ year: 2026, month: 2 }).days[0], 1)
  assert.equal(buildMonth({ year: 2027, month: 5 }).days.length, 42)
  for (const month of [0, 13, 2.5]) assert.throws(() => buildMonth({ year: 2027, month }), RangeError)
})

test('the selected wedding day comes from the Indian civil date even on a device west of UTC', () => {
  const previousTimezone = process.env.TZ
  try {
    process.env.TZ = 'America/Los_Angeles'
    assert.equal(new Date(wedding.date).getDate(), 7)
    const calendar = getWeddingCalendar()
    assert.equal(calendar.year, 2027)
    assert.equal(calendar.month, 2)
    assert.equal(calendar.selectedDay, 8)
    assert.deepEqual(calendar.highlightedDays, [7, 8])
    assert.equal(calendar.days.indexOf(calendar.highlightedDays[0]) % 7, 0)
    assert.equal(calendar.days.indexOf(calendar.selectedDay) % 7, 1)
  } finally {
    if (previousTimezone === undefined) delete process.env.TZ
    else process.env.TZ = previousTimezone
  }
})

test('the highlighted date downloads the requested event with exact times and location', () => {
  const event = getWeddingCalendarEvent()
  assert.equal(event.id, 'wedding')
  assert.equal(event.title, 'Murali krishnan & Archana — Wedding')
  assert.equal(event.start, '2027-02-08T06:00:00+05:30')
  assert.equal(event.end, '2027-02-08T07:00:00+05:30')
  assert.equal(event.location, 'SSKR Thirumana Mahal, Velagoundan Pudhur, Omalur, Omalur–Tharamangalam Main Road, Salem, Tamil Nadu.')
  const unfolded = createCalendarEvent(event, new Date('2026-12-03T06:00:00Z')).replace(/\r\n[ \t]/g, '')
  assert.ok(unfolded.includes('SUMMARY:Murali krishnan & Archana — Wedding\r\n'))
  assert.ok(unfolded.includes('LOCATION:SSKR Thirumana Mahal\\, Velagoundan Pudhur\\, Omalur\\, Omalur–Tharamangalam Main Road\\, Salem\\, Tamil Nadu.\r\n'))
  assert.match(unfolded, /DTSTART:20270208T003000Z\r\n/)
  assert.match(unfolded, /DTEND:20270208T013000Z\r\n/)
})
