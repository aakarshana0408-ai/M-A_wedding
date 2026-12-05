import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimate, useInView, useIsPresent, useReducedMotion } from 'framer-motion'
import { wedding } from '../config/wedding'
import { CountdownDivider, CountdownJoiner } from './countdown/CountdownOrnaments'
import './countdown/countdown.css'

const EASE = [.22, 1, .36, 1]
const UNITS = ['days', 'hours', 'minutes', 'seconds']

export function getCountdown(target, now = Date.now()) {
  const seconds = Math.max(0, Math.floor((new Date(target).getTime() - now) / 1000))
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60, complete: seconds === 0 }
}

function CrossfadeDigit({ value }) {
  const present = useIsPresent()
  return <motion.span className={present ? 'countdown-value' : 'ct-digit-previous'} aria-hidden={present ? undefined : true}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .32, ease: EASE }}>{value}</motion.span>
}

function CountdownFrame({ unit, value, reduced }) {
  const digits = String(value).padStart(2, '0')
  return <div className="countdown-unit ct-unit" data-countdown-reveal>
    <div className="ct-frame" aria-hidden="true"><img src="/images/countdown/ornamental-frame.webp" alt="" width="1334" height="1179" decoding="async" /></div>
    <div className="ct-unit-copy">
      <span className="ct-digits">
        {reduced ? <span className="countdown-value">{digits}</span> : <AnimatePresence initial={false}><CrossfadeDigit key={digits} value={digits} /></AnimatePresence>}
      </span>
      <span className="countdown-label">{unit.toUpperCase()}</span>
    </div>
    <CountdownJoiner className="ct-joiner" />
  </div>
}

function useCountdownEntrance(reduced) {
  const [scope, animate] = useAnimate()
  const visible = useInView(scope, { once: true, amount: .18 })
  const [reveal, setReveal] = useState('waiting')
  const completed = useRef(false)
  useEffect(() => {
    if (reduced) { completed.current = true; setReveal('complete'); return }
    if (!visible || completed.current) return
    let disposed = false, controls
    const finish = () => { if (!disposed) { completed.current = true; setReveal('complete') } }
    setReveal('playing')
    try {
      controls = animate([
        ['.ct-background', { opacity: [0, 1] }, { at: 0, duration: 1.15 }],
        ['.ct-divider-top', { opacity: [0, 1] }, { at: .15, duration: .75 }],
        ['.ct-eyebrow', { opacity: [0, 1], y: [5, 0] }, { at: .25, duration: .75 }],
        ['.ct-title', { opacity: [0, 1], y: [8, 0] }, { at: .4, duration: 1 }],
        ...UNITS.map((_, index) => [`.ct-unit:nth-child(${index + 1})`, { opacity: [0, 1], y: [7, 0] }, { at: .75 + index * .13, duration: .8 }]),
        ['.ct-divider-bottom', { opacity: [0, 1] }, { at: 1.15, duration: .8 }],
      ], { defaultTransition: { ease: EASE } })
      Promise.resolve(controls).then(finish, finish)
    } catch { finish() }
    return () => { disposed = true; controls?.stop() }
  }, [visible, reduced, scope, animate])
  return { scope, reveal }
}

export default function Countdown() {
  const [time, setTime] = useState(() => getCountdown(wedding.date))
  const reduced = useReducedMotion()
  const { scope, reveal } = useCountdownEntrance(reduced)
  useEffect(() => {
    const timer = setInterval(() => setTime(getCountdown(wedding.date)), 1000)
    return () => clearInterval(timer)
  }, [])
  return <section ref={scope} className="countdown-section countdown-temple" aria-labelledby="countdown-title" data-reveal={reveal}>
    <link rel="preload" as="font" type="font/woff2" href="/fonts/countdown-great-vibes-latin-400.woff2" crossOrigin="anonymous" />
    <picture className="ct-background" aria-hidden="true" data-countdown-reveal>
      <img src="/images/countdown/temple-sunrise-landscape.webp" alt="" width="1920" height="819" loading="lazy" decoding="async" />
    </picture>
    <div className="ct-content">
      <CountdownDivider compact className="ct-divider-top" />
      <p className="ct-eyebrow" data-countdown-reveal>EVERY MOMENT BRINGS US CLOSER</p>
      <h2 className="ct-title" id="countdown-title" data-countdown-reveal><span className="ct-title-serif">Counting down to</span>{' '}<span className="ct-title-script">Forever</span></h2>
      <div className="countdown-clock" role="timer" aria-live="off" aria-label={`${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds until the wedding`}>
        {UNITS.map((unit) => <CountdownFrame key={unit} unit={unit} value={time[unit]} reduced={reduced} />)}
      </div>
      <CountdownDivider className="ct-divider-bottom" />
      <p className="ct-completion" aria-live="polite" aria-atomic="true">{time.complete ? 'Our beautiful beginning is here' : ''}</p>
    </div>
  </section>
}
