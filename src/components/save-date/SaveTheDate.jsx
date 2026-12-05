import { useEffect, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { downloadCalendar } from '../../lib/calendar'
import { getCountdown } from '../Countdown'
import { LotusDivider } from '../celebrations/CelebrationsOrnaments'
import { CountdownCorners, Heart, SaveDateBranch } from './SaveDateOrnaments'
import { getWeddingCalendar, getWeddingCalendarEvent } from './calendar'
import './save-date.css'

const ARTWORK = '/images/save-date/watercolour-feet-paper.webp'
const EASE = [.22, 1, .36, 1]
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const UNITS = ['Days', 'Hours', 'Minutes', 'Seconds']
const MONTH = getWeddingCalendar()
const WEEKS = Array.from({ length: MONTH.days.length / 7 }, (_, index) => MONTH.days.slice(index * 7, index * 7 + 7))

function useSaveDateEntrance(reduced) {
  const [scope, animate] = useAnimate()
  const inView = useInView(scope, { once: true, amount: .15 })
  const [state, setState] = useState('waiting')
  const finished = useRef(false)
  useEffect(() => {
    if (reduced) { finished.current = true; setState('complete'); return }
    if (!inView || finished.current) return
    let disposed = false, controls
    const complete = () => { if (!disposed) { finished.current = true; setState('complete') } }
    setState('revealing')
    try {
      controls = animate([
        ['.sd-paper, .sd-artwork', { opacity: [0, 1] }, { at: 0, duration: .9 }],
        ['.sd-heading', { opacity: [0, 1], '--sd-painted': ['-25%', '125%'] }, { at: .2, duration: .9 }],
        ['.sd-top-divider', { opacity: [0, 1] }, { at: .4, duration: .6 }],
        ['.sd-month', { opacity: [0, 1] }, { at: .5, duration: .65 }],
        ['.sd-weekdays', { opacity: [0, 1] }, { at: .65, duration: .6 }],
        ...WEEKS.map((_, index) => [`.sd-week-row:nth-child(${index + 1})`, { opacity: [0, 1] }, { at: .75 + index * .055, duration: .55 }]),
        ['.sd-wedding-day', { opacity: [0, 1] }, { at: .95, duration: .6 }],
        ['.sd-calendar-divider', { opacity: [0, 1] }, { at: 1.15, duration: .65 }],
        ['.sd-countdown', { opacity: [0, 1], y: [4, 0] }, { at: 1.25, duration: .7 }],
        ['.sd-bottom-divider', { opacity: [0, 1] }, { at: 1.35, duration: .65 }],
      ], { defaultTransition: { ease: EASE } })
      Promise.resolve(controls).then(complete, complete)
    } catch { complete() }
    return () => { disposed = true; controls?.stop() }
  }, [inView, reduced, scope, animate])
  return { scope, state }
}

function WeddingCalendar({ onDownload }) {
  return <table className="sd-calendar" aria-labelledby="sd-month-title">
    <thead><tr className="sd-weekdays" data-sd-reveal>{WEEKDAYS.map(day => <th key={day} scope="col" aria-label={day}><abbr title={day}>{day[0]}</abbr></th>)}</tr></thead>
    <tbody>{WEEKS.map((week, index) => <tr className="sd-week-row" key={index} data-sd-reveal>{week.map((day, column) => {
      const date = day && `${MONTH.year}-${String(MONTH.month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      const highlighted = MONTH.highlightedDays.includes(day)
      const content = <>{highlighted && <Heart className="sd-heart" />}<time className="sd-day" dateTime={date}>{day}</time></>
      return <td className="sd-cell" key={column}>{day === MONTH.selectedDay
        ? <button type="button" className="sd-wedding-day" onClick={onDownload} aria-label={`Add ${day} ${MONTH.label} wedding to your calendar`} data-sd-reveal>{content}</button>
        : highlighted
          ? <span className="sd-wedding-day" style={{ cursor: 'default' }} data-sd-reveal>{content}</span>
          : day && content}</td>
    })}</tr>)}</tbody>
  </table>
}

export default function SaveTheDate({ notify }) {
  const reduced = useReducedMotion()
  const { scope, state } = useSaveDateEntrance(reduced)
  const [time, setTime] = useState(() => getCountdown(wedding.date))
  useEffect(() => {
    const timer = setInterval(() => setTime(getCountdown(wedding.date)), 1000)
    return () => clearInterval(timer)
  }, [])
  const calendar = () => {
    try { downloadCalendar(getWeddingCalendarEvent()); notify?.('Wedding calendar file downloaded.') }
    catch { notify?.('Your calendar download could not start. Please try again.') }
  }
  return <section ref={scope} id="save-the-date" className="save-date-section" aria-labelledby="save-date-title" data-reveal-state={state}>
    <div className="sd-canvas">
      <div className="sd-paper" style={{ backgroundImage: `url(${ARTWORK})` }} aria-hidden="true" data-sd-reveal />
      <div className="sd-content">
        <div className="sd-artwork" aria-hidden="true" data-sd-reveal><img src={ARTWORK} alt="" width="941" height="1672" loading="lazy" decoding="async" /></div>
        <h2 id="save-date-title" className="sd-heading" data-sd-reveal>Save the Date</h2>
        <LotusDivider className="sd-top-divider" />
        <h3 id="sd-month-title" className="sd-month" data-sd-reveal>{MONTH.label}</h3>
        <WeddingCalendar onDownload={calendar} />
        <div className="sd-calendar-divider" aria-hidden="true" data-sd-reveal><SaveDateBranch /><SaveDateBranch mirrored /></div>
        <div className="sd-countdown" role="timer" aria-live="off" aria-label={`${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds until the wedding`} data-sd-reveal>
          <CountdownCorners className="sd-countdown-corners" />
          {UNITS.map(unit => <div className="sd-unit" key={unit}><span className="sd-value">{String(time[unit.toLowerCase()]).padStart(2, '0')}</span><span className="sd-label">{unit}</span></div>)}
        </div>
        <LotusDivider className="sd-bottom-divider" />
      </div>
    </div>
  </section>
}
