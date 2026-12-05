import { useEffect, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { LotusDivider } from '../celebrations/CelebrationsOrnaments'
import VenueQRCode from './VenueQRCode'
import VenueHall from './VenueHall'
import './venue.css'

const ARTWORK = '/images/venue/divine-hands-soft-lotus.webp'
const EASE = [.22, 1, .36, 1]

function useVenueReveal(reduced) {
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
        ['.ve-stationery-art', { opacity: [0, 1] }, { at: 0, duration: .8 }],
        ['.ve-heading', { opacity: [0, 1], y: [4, 0] }, { at: .2, duration: .75 }],
        ['.ve-hall', { opacity: [0, 1] }, { at: .4, duration: .75 }],
        ['.ve-name, .ve-address', { opacity: [0, 1], y: [3, 0] }, { at: .55, duration: .75 }],
        ['.ve-directions', { opacity: [0, 1] }, { at: .8, duration: .75 }],
        ['.ve-closing, .ve-divider', { opacity: [0, 1] }, { at: 1.05, duration: .7 }],
      ], { defaultTransition: { ease: EASE } })
      Promise.resolve(controls).then(complete, complete)
    } catch { complete() }
    return () => { disposed = true; controls?.stop() }
  }, [inView, reduced, scope, animate])
  return { scope, state }
}

export default function Venue() {
  const reduced = useReducedMotion()
  const { scope, state } = useVenueReveal(reduced)
  return <section ref={scope} className="venue-section venue-stationery" id="venue" aria-labelledby="venue-title" data-reveal-state={state}>
    <div className="ve-canvas">
      <div className="ve-stationery-art" data-ve-reveal aria-hidden="true">
        <div className="ve-background-top"><img src={ARTWORK} alt="" width="941" height="1672" loading="lazy" decoding="async" /></div>
        <div className="ve-hand-veil" />
        <div className="ve-background-bottom"><img src={ARTWORK} alt="" width="941" height="1672" loading="lazy" decoding="async" /></div>
      </div>
      <div className="ve-content">
        <h2 id="venue-title" className="ve-heading" data-ve-reveal><em>Venue</em></h2>
        <VenueHall className="ve-hall" />
        <h3 className="ve-name" data-ve-reveal>{wedding.venue.name}</h3>
        <address className="ve-address" data-ve-reveal>{wedding.venue.addressLines.map(line => <span key={line}>{line}</span>)}</address>
        <div className="ve-directions" data-ve-reveal><VenueQRCode url={wedding.venue.mapsUrl} /></div>
        <p className="ve-closing" data-ve-reveal>{wedding.messages.lookingForward}</p>
        <LotusDivider className="ve-divider" />
      </div>
    </div>
  </section>
}
