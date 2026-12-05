import { useEffect, useId, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { Heart, Share2 } from 'lucide-react'
import { wedding } from '../../config/wedding'
import './footer.css'

function DiamondDivider() {
  return <span className="ft-separator" aria-hidden="true">
    <svg viewBox="0 0 18 22" fill="none" focusable="false">
      <path d="m9 2 7 9-7 9-7-9 7-9Zm0 4 4 5-4 5-4-5 4-5ZM2 11h14M9 2v18" stroke="currentColor" strokeWidth=".9" />
    </svg>
  </span>
}

function InfinityDivider() {
  return <div className="ft-divider" aria-hidden="true">
    <span className="ft-divider-line" />
    <svg className="ft-infinity" viewBox="0 0 100 40" fill="none" focusable="false">
      <path d="M5 23c15 6 25 1 37-10C55 1 70 5 88 13c-2 15-18 23-31 15L38 13C23 2 9 9 16 24c7 16 27 11 39 0L73 12c9-6 17-1 23-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 27c9 6 20 0 30-6M60 12c8 7 17 14 27 8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
    <span className="ft-divider-line" />
  </div>
}

function useFooterReveal() {
  const [scope, animate] = useAnimate()
  const inView = useInView(scope, { once: true, amount: .25 })
  const reduced = useReducedMotion()
  const finished = useRef(false)
  const [state, setState] = useState('waiting')
  useEffect(() => {
    if (reduced) { finished.current = true; setState('complete'); return }
    if (!inView || finished.current) return
    let disposed = false, controls
    const complete = () => { if (!disposed) { finished.current = true; setState('complete') } }
    setState('revealing')
    try {
      controls = animate([
        ['.ft-identity', { opacity: [0, 1] }, { at: 0, duration: .7 }],
        ['.ft-divider', { opacity: [0, 1] }, { at: .15, duration: .7 }],
        ['.ft-divider-line', { scaleX: [0, 1] }, { at: .15, duration: .8 }],
        ['.ft-share', { opacity: [0, 1] }, { at: .3, duration: .7 }],
      ], { defaultTransition: { ease: [.22, 1, .36, 1] } })
      Promise.resolve(controls).then(complete, complete)
    } catch { complete() }
    return () => { disposed = true; controls?.stop() }
  }, [animate, inView, reduced, scope])
  return { scope, state }
}

export default function Footer({ onShare }) {
  const { scope, state } = useFooterReveal()
  const goldId = `footer-gold-${useId().replace(/:/g, '')}`
  const [sharing, setSharing] = useState(false)
  const share = async () => {
    if (sharing) return
    setSharing(true)
    try { await onShare() } finally { setSharing(false) }
  }
  return <footer ref={scope} id="footer" className="site-footer invitation-footer" aria-label="Wedding invitation footer" data-reveal-state={state}>
    <svg className="ft-foil-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs><linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#cba465" /><stop offset=".35" stopColor="#f5d298" />
        <stop offset=".5" stopColor="#fff0c9" /><stop offset=".75" stopColor="#dfb878" /><stop offset="1" stopColor="#f5d9a5" />
      </linearGradient></defs>
    </svg>
    <div className="ft-inner">
      <div className="ft-identity" data-ft-reveal>
        <a className="ft-initials ft-gold-text" data-initials={wedding.couple.initials} href="#home" aria-label="M and A — back to invitation">{wedding.couple.initials}</a>
        <DiamondDivider />
        <div className="ft-details">
          <p className="ft-date ft-gold-text">{wedding.dateLabel.toUpperCase()}</p>
          <p className="ft-made-with-love"><span className="ft-gold-text">Made with love.</span> <Heart aria-hidden="true" fill={`url(#${goldId})`} strokeWidth="0" /></p>
        </div>
      </div>
      <InfinityDivider />
      <button className="ft-share" type="button" onClick={share} disabled={sharing} aria-busy={sharing} data-ft-reveal>
        <Share2 aria-hidden="true" stroke={`url(#${goldId})`} strokeWidth="1.5" /><span className="ft-gold-text">Share invitation</span>
      </button>
    </div>
  </footer>
}
