import { useEffect, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import './closing.css'

const ARTWORK = '/images/closing/reference-stationery.webp'
const WIDTH = 980
const HEIGHT = 1604
// Windows of the approved, text-free artwork, in its original pixel coordinates.
// They share one cached image; the lettering is never part of the image.
const DETAILS = [
  { name: 'thoranam', rect: [0, 0, 980, 190] },
  { name: 'top-divider', rect: [295, 299, 390, 55] },
  { name: 'heading-divider', rect: [323, 435, 337, 32] },
  { name: 'swish', rect: [395, 656, 202, 41] },
  { name: 'lamp-left', rect: [25, 742, 147, 272] },
  { name: 'lamp-right', rect: [808, 742, 147, 272] },
  { name: 'rings', rect: [240, 958, 500, 66] },
  { name: 'botanical', rect: [380, 1310, 220, 52] },
  { name: 'bottom-divider', rect: [245, 1480, 490, 65] },
]
// Keep the original paper visible while each decorative window fades in.
const holes = DETAILS.map(({ rect: [x, y, w, h] }) => `M${x + 1} ${y + 1}h${w - 2}v${h - 2}h-${w - 2}Z`).join(' ')
const paperMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}"><path fill="white" fill-rule="evenodd" d="M0 0H${WIDTH}V${HEIGHT}H0Z ${holes}"/></svg>`)}")`

function ArtworkDetail({ name, rect: [x, y, width, height] }) {
  return <div className={`cl-art-detail cl-${name}`} data-cl-reveal aria-hidden="true" style={{
    left: `${x / WIDTH * 100}%`, top: `${y / HEIGHT * 100}%`,
    width: `${width / WIDTH * 100}%`, height: `${height / HEIGHT * 100}%`,
  }}>
    <img src={ARTWORK} alt="" width={WIDTH} height={HEIGHT} loading="lazy" decoding="async" style={{
      width: `${WIDTH / width * 100}%`, height: `${HEIGHT / height * 100}%`,
      left: `${-x / width * 100}%`, top: `${-y / height * 100}%`,
    }} />
  </div>
}

function useClosingReveal() {
  const [scope, animate] = useAnimate()
  const reduced = useReducedMotion()
  const inView = useInView(scope, { once: true, amount: .12 })
  const [state, setState] = useState('waiting')
  const finished = useRef(false)
  useEffect(() => {
    if (reduced) { finished.current = true; setState('complete'); return }
    if (!inView || finished.current) return
    let disposed = false, controls
    const complete = () => { if (!disposed) { finished.current = true; setState('complete') } }
    setState('revealing')
    const fade = { opacity: [0, 1] }
    const text = { opacity: [0, 1], y: [3, 0] }
    try {
      controls = animate([
        ['.cl-thoranam', fade, { at: 0, duration: .85 }],
        ['.cl-tamil, .cl-top-divider', fade, { at: .15, duration: .75 }],
        ['.cl-eyebrow, .cl-heading-divider', text, { at: .3, duration: .75 }],
        ['.cl-main-line', text, { at: .4, duration: .8 }],
        ['.cl-memory-line, .cl-swish', text, { at: .55, duration: .8 }],
        ['.cl-message', text, { at: .7, duration: .75 }],
        ['.cl-lamp-left, .cl-lamp-right, .cl-rings', fade, { at: .75, duration: .85 }],
        ['.cl-love, .cl-groom', text, { at: .95, duration: .75 }],
        ['.cl-ampersand', fade, { at: 1.05, duration: .7 }],
        ['.cl-bride', text, { at: 1.15, duration: .75 }],
        ['.cl-botanical, .cl-compliments, .cl-bottom-divider', fade, { at: 1.3, duration: .75 }],
      ], { defaultTransition: { ease: [.22, 1, .36, 1] } })
      Promise.resolve(controls).then(complete, complete)
    } catch { complete() }
    return () => { disposed = true; controls?.stop() }
  }, [animate, inView, reduced, scope])
  return { scope, state }
}

export default function Closing() {
  const { scope, state } = useClosingReveal()
  return <section ref={scope} id="closing" className="closing-section closing-stationery" aria-labelledby="closing-title" data-reveal-state={state}>
    <div className="cl-canvas">
      <img className="cl-paper" src={ARTWORK} alt="" aria-hidden="true" width={WIDTH} height={HEIGHT} loading="lazy" decoding="async" style={{ maskImage: paperMask }} />
      {DETAILS.map(detail => <ArtworkDetail key={detail.name} {...detail} />)}
      <div className="cl-copy">
        <p className="cl-tamil" lang="ta" data-cl-reveal>இனிய திருமண நல்வாழ்த்துக்கள்</p>
        <p className="cl-eyebrow" data-cl-reveal>A DAY TO CHERISH, WITH YOU</p>
        <h2 id="closing-title" className="cl-main-line" data-cl-reveal>Come for the celebration.</h2>
        <p className="cl-memory-line" data-cl-reveal>Stay in our memories.</p>
        <p className="cl-message" data-cl-reveal>Your presence and blessings will make <br />our special day even more <br />memorable. We look forward to <br />celebrating with you.</p>
        <p className="cl-love" data-cl-reveal>With love,</p>
        <p className="cl-groom" data-cl-reveal>{wedding.couple.groom}</p>
        <p className="cl-ampersand" data-cl-reveal>&amp;</p>
        <p className="cl-bride" data-cl-reveal>{wedding.couple.bride}</p>
        <p className="cl-compliments" data-cl-reveal>With best compliments from friends <br />and relatives.</p>
      </div>
    </div>
  </section>
}
