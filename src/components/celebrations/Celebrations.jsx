import { useEffect, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { Clock3, MapPin } from 'lucide-react'
import { events, wedding } from '../../config/wedding'
import { downloadCalendar } from '../../lib/calendar'
import { FloralDivider, LotusDivider } from './CelebrationsOrnaments'
import './celebrations.css'

const EASE = [.22, 1, .36, 1]
const ARTWORK = {
  reception: { src: '/images/celebrations/reception-reference-clean.webp', width: 941, height: 1672 },
  wedding: { src: '/images/celebrations/wedding-temple-ivory.webp', width: 1024, height: 1536 },
}
const PETALS = [
  { left: '6%', size: 8, duration: 15, delay: -1, drift: 9, start: -12, turn: 45 },
  { left: '13%', size: 11, duration: 18, delay: -8, drift: -12, start: 24, turn: -30 },
  { left: '21%', size: 7, duration: 14, delay: -3, drift: 8, start: -28, turn: 34 },
  { left: '80%', size: 12, duration: 17, delay: -11, drift: -10, start: 9, turn: -38 },
  { left: '89%', size: 8, duration: 16, delay: -6, drift: 12, start: 31, turn: 62 },
  { left: '95%', size: 10, duration: 19, delay: -14, drift: -8, start: -8, turn: -52 },
]

function dividerReveal(selector, at) {
  return [
    [`${selector} .ce-ornament-centre`, { opacity: [0, 1] }, { at, duration: .55 }],
    [`${selector} .ce-ornament-line-left, ${selector} .ce-ornament-line-right`, { opacity: [0, 1], scaleX: [0, 1] }, { at: at + .08, duration: .7 }],
  ]
}

function useInvitationReveal(kind, reduced) {
  const [scope, animate] = useAnimate()
  const inView = useInView(scope, { once: true, amount: .12 })
  const visible = useInView(scope, { amount: 0 })
  const [state, setState] = useState('waiting')
  const [fontsReady, setFontsReady] = useState(false)
  const finished = useRef(false)

  useEffect(() => {
    if (!inView || finished.current) return
    let disposed = false, controls, watchdog
    const complete = () => {
      if (disposed) return
      finished.current = true
      setState('complete')
      clearTimeout(watchdog)
    }
    const prepare = async () => {
      const image = scope.current?.querySelector('.ce-background img')
      await Promise.race([
        Promise.allSettled([
          document.fonts?.load('500 1em "Celebrations Cormorant Garamond"'),
          document.fonts?.load('italic 500 1em "Celebrations Cormorant Garamond"'),
          image?.decode(),
          ...(kind === 'wedding' ? [
            document.fonts?.load('400 1em "Wedding Invitation Script"', 'Our Wedding'),
            scope.current?.querySelector('.ce-ganesha img')?.decode(),
          ] : []),
        ]),
        new Promise(resolve => { watchdog = setTimeout(resolve, 5000) }),
      ])
      clearTimeout(watchdog)
      if (disposed) return
      setFontsReady(true)
      if (reduced) { complete(); return }
      setState('revealing')
      const common = [
        ['.ce-art-paper', { opacity: [0, 1] }, { at: 0, duration: .75 }],
        ['.ce-art-top', { opacity: [0, 1] }, { at: .08, duration: 1.05 }],
        ['.ce-heading', { opacity: [0, 1], y: [5, 0] }, { at: .24, duration: .8 }],
        ...dividerReveal('.ce-heading-divider', .32),
        ['.ce-weekday', { opacity: [0, 1], y: [4, 0] }, { at: .5, duration: .7 }],
      ]
      const date = kind === 'reception' ? [
        ['.ce-reception-month', { opacity: [0, 1], y: [4, 0] }, { at: .62, duration: .7 }],
        ['.ce-reception-day', { opacity: [0, 1], y: [4, 0] }, { at: .74, duration: .8 }],
        ['.ce-reception-year', { opacity: [0, 1], y: [4, 0] }, { at: .86, duration: .7 }],
        ...dividerReveal('.ce-top-divider', .16),
        ...dividerReveal('.ce-date-divider', .96),
      ] : [
        ['.ce-ganesha', { opacity: [0, 1] }, { at: .08, duration: 1.05 }],
        ['.ce-invitation-line', { opacity: [0, 1], y: [4, 0] }, { at: .16, duration: .75 }],
        ...dividerReveal('.ce-top-divider', .26),
        ['.ce-wedding-day', { opacity: [0, 1], scale: [.985, 1] }, { at: .66, duration: .85 }],
        ['.ce-wedding-month', { opacity: [0, 1], y: [4, 0] }, { at: .86, duration: .7 }],
        ['.ce-wedding-year', { opacity: [0, 1], y: [4, 0] }, { at: 1, duration: .7 }],
        ...dividerReveal('.ce-date-divider', 1.02),
      ]
      try {
        controls = animate([
          ...common, ...date,
          ['.ce-time', { opacity: [0, 1], y: [4, 0] }, { at: 1.08, duration: .75 }],
          ...dividerReveal('.ce-venue-divider', 1.16),
          ['.ce-venue', { opacity: [0, 1], y: [4, 0] }, { at: 1.24, duration: .75 }],
          ...dividerReveal('.ce-final-divider', 1.36),
          ['.ce-art-bottom', { opacity: [0, 1] }, { at: .75, duration: 1.35 }],
        ], { defaultTransition: { ease: EASE } })
        watchdog = setTimeout(complete, 4500)
        Promise.resolve(controls).then(complete, complete)
      } catch { complete() }
    }
    prepare().catch(complete)
    return () => { disposed = true; controls?.stop(); clearTimeout(watchdog) }
  }, [inView, reduced, kind, scope, animate])
  return { scope, state, visible, fontsReady }
}

function InvitationArtwork({ kind }) {
  const artwork = ARTWORK[kind]
  return <div className="ce-artwork ce-background" aria-hidden="true">
    {['paper', 'top', 'bottom'].map(part => <div className={`ce-art-layer ce-art-${part}`} key={part} data-ce-reveal>
      <img src={artwork.src} alt="" width={artwork.width} height={artwork.height} loading="lazy" decoding="async" />
    </div>)}
    {kind === 'wedding' && <div className="ce-ganesha" data-ce-reveal>
      <img src="/images/celebrations/wedding-ganesha-gold.png" alt="" width="798" height="1054" loading="lazy" decoding="async" />
    </div>}
  </div>
}

function CelebrationPetals({ running }) {
  return <div className="ce-petals" aria-hidden="true" data-running={running}>
    {PETALS.map((petal, index) => <span className="ce-petal" key={index} style={{
      '--ce-petal-left': petal.left, '--ce-petal-size': `${petal.size}px`, '--ce-petal-duration': `${petal.duration}s`,
      '--ce-petal-delay': `${petal.delay}s`, '--ce-petal-drift': `${petal.drift}px`,
      '--ce-petal-start': `${petal.start}deg`, '--ce-petal-turn': `${petal.turn}deg`,
    }}><img src="/images/celebrations/rose-petal.png" alt="" width="128" height="128" decoding="async" /></span>)}
  </div>
}

function ReceptionDate({ event, onCalendar }) {
  const [day, month, year] = event.dateLabel.split(' ')
  return <button className="event-calendar ce-date ce-reception-date" onClick={() => onCalendar(event)} aria-label={`Add ${event.title.toLowerCase()} on ${month.toUpperCase()} ${day} ${year} to calendar`}>
    <time dateTime={event.start.slice(0, 10)}>
      <span className="ce-reception-month ce-date-side" data-ce-reveal>{month.toUpperCase()}</span>{' '}
      <span className="ce-reception-day" data-ce-reveal>{day}</span>{' '}
      <span className="ce-reception-year ce-date-side" data-ce-reveal>{year}</span>
    </time>
  </button>
}

function WeddingDate({ event, onCalendar }) {
  const [day, month, year] = event.dateLabel.split(' ')
  return <button className="event-calendar ce-date ce-wedding-date" onClick={() => onCalendar(event)} aria-label={`Add ${event.title.toLowerCase()} on ${event.dateLabel} to calendar`}>
    <time dateTime={event.start.slice(0, 10)}>
      <span className="ce-wedding-day" data-ce-reveal>{day}</span>{' '}
      <span className="ce-wedding-month" data-ce-reveal>{month.toUpperCase()}</span>{' '}
      <span className="ce-wedding-year" data-ce-reveal>{year}</span>
    </time>
  </button>
}

function EventTime({ event }) {
  return <p className="ce-time" data-ce-reveal><Clock3 aria-hidden="true" strokeWidth={1.3} /><span>{event.timeLabel} IST</span></p>
}

function EventVenue({ reception }) {
  return <p className="ce-venue" data-ce-reveal><MapPin aria-hidden="true" strokeWidth={1.5} /><span>{reception ? wedding.venue.name.toUpperCase() : wedding.venue.name}<br />{reception ? 'OMALUR' : 'Omalur'}</span></p>
}

function WeddingDateRule() {
  return <svg className="ce-divider ce-date-divider" width="500" height="52" viewBox="0 0 500 52" fill="none" aria-hidden="true" focusable="false">
    <path className="ce-ornament-line-left" d="M0 26H244" stroke="currentColor" strokeWidth="1" />
    <path className="ce-ornament-line-right" d="M256 26H500" stroke="currentColor" strokeWidth="1" />
    <path className="ce-ornament-centre" d="M245 26L250 22L255 26L250 30Z" fill="currentColor" />
  </svg>
}

function EventInvitation({ kind, event, onCalendar }) {
  const reduced = useReducedMotion()
  const { scope, state, visible, fontsReady } = useInvitationReveal(kind, reduced)
  const petalsRunning = visible && !reduced && state !== 'waiting'
  const reception = kind === 'reception'
  const Divider = reception ? FloralDivider : LotusDivider
  return <section ref={scope} id={reception ? 'celebrations' : 'wedding'} className={`celebrations-section celebrations-invitation ce-${kind}-page`} aria-labelledby={`ce-${kind}-title`} data-event={kind} data-reveal-state={state} data-fonts-ready={fontsReady} data-petals={reduced ? 'off' : petalsRunning ? 'running' : 'paused'}>
    <div className="ce-canvas">
      <InvitationArtwork kind={kind} />
      <div className={`ce-content ce-${kind}`}>
        {!reception && <p className="ce-invitation-line" data-ce-reveal>We invite you to</p>}
        <Divider className="ce-divider ce-top-divider" animateParts />
        <h2 id={`ce-${kind}-title`} className={`ce-heading ce-${kind}-heading`} data-ce-reveal>{reception ? 'Our Reception' : 'Our Wedding'}</h2>
        <Divider className="ce-divider ce-heading-divider" animateParts />
        <p className="ce-weekday" data-ce-reveal>{event.day.toUpperCase()}</p>
        {reception ? <ReceptionDate event={event} onCalendar={onCalendar} /> : <WeddingDate event={event} onCalendar={onCalendar} />}
        {reception ? <Divider className="ce-divider ce-date-divider" animateParts /> : <WeddingDateRule />}
        <EventTime event={event} />
        <Divider className="ce-divider ce-venue-divider" animateParts />
        <EventVenue reception={reception} />
        <Divider className="ce-divider ce-final-divider" animateParts />
      </div>
      <CelebrationPetals running={petalsRunning} />
    </div>
  </section>
}

export default function Celebrations({ notify }) {
  const reception = events.find(event => event.id === 'reception')
  const ceremony = events.find(event => event.id === 'wedding')
  const calendar = event => {
    try { downloadCalendar(event); notify?.(`${event.title} calendar file downloaded.`) }
    catch { notify?.('Your calendar download could not start. Please try again.') }
  }
  return <>
    <EventInvitation kind="reception" event={reception} onCalendar={calendar} />
    <EventInvitation kind="wedding" event={ceremony} onCalendar={calendar} />
  </>
}
