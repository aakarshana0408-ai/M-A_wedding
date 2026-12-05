import { useEffect, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { Lotus } from '../Ornaments'
import { FamilyArch, FamilyDivider, FamilyLabelBranch } from './FamilyOrnaments'
import './family.css'

const ARTWORK = '/images/family/botanical-temple-stationery.webp'
const EASE = [.22, 1, .36, 1]

function useFamilyReveal(reduced) {
  const [scope, animate] = useAnimate()
  const inView = useInView(scope, { once: true, amount: .12 })
  const [reveal, setReveal] = useState('waiting')
  const completed = useRef(false)
  useEffect(() => {
    if (reduced) { completed.current = true; setReveal('complete'); return }
    if (!inView || completed.current) return
    let disposed = false, controls
    const finish = () => { if (!disposed) { completed.current = true; setReveal('complete') } }
    setReveal('playing')
    try {
      controls = animate([
        ['.fa-art, .fa-arch', { opacity: [0, 1] }, { at: 0, duration: 1.1 }],
        ['.fa-top-lotus', { opacity: [0, 1] }, { at: .15, duration: .7 }],
        ['.fa-eyebrow, .fa-top-line', { opacity: [0, 1] }, { at: .25, duration: .75 }],
        ['.fa-heading', { opacity: [0, 1], y: [6, 0] }, { at: .35, duration: 1 }],
        ['.fa-heading-divider', { opacity: [0, 1] }, { at: .5, duration: .7 }],
        ['.fa-invitation', { opacity: [0, 1] }, { at: .6, duration: .8 }],
        ['.fa-groom', { opacity: [0, 1], y: [5, 0] }, { at: .8, duration: .8 }],
        ['.fa-between', { opacity: [0, 1] }, { at: 1, duration: .65 }],
        ['.fa-bride', { opacity: [0, 1], y: [5, 0] }, { at: 1.05, duration: .85 }],
        ['.fa-after', { opacity: [0, 1] }, { at: 1.2, duration: .6 }],
        ['.fa-closing, .fa-bottom-line', { opacity: [0, 1] }, { at: 1.35, duration: .65 }],
        ['.fa-landscape', { opacity: [0, 1] }, { at: 1.15, duration: .9 }],
      ], { defaultTransition: { ease: EASE } })
      Promise.resolve(controls).then(finish, finish)
    } catch { finish() }
    return () => { disposed = true; controls?.stop() }
  }, [inView, reduced, scope, animate])
  return { scope, reveal }
}

function FamilyGroup({ person, role }) {
  return <div className={`fa-family fa-${role}`} role="group" aria-labelledby={`fa-${role}-label`} data-family-reveal>
    <p className="fa-family-label" id={`fa-${role}-label`}><FamilyLabelBranch /><span>{role === 'groom' ? "GROOM'S FAMILY" : "BRIDE'S FAMILY"}</span><FamilyLabelBranch mirrored /></p>
    <h3 className="fa-parents"><span className="fa-name">{person.parents[0]}</span><span className="fa-ampersand">&</span><span className="fa-name">{person.parents[1]}</span></h3>
    <p className="fa-address"><MapPin aria-hidden="true" strokeWidth={1.6} /><span>{person.hometown}</span></p>
  </div>
}

export default function Families() {
  const reduced = useReducedMotion()
  const { scope, reveal } = useFamilyReveal(reduced)
  return <section ref={scope} className="families-section family-stationery" aria-labelledby="families-title" data-reveal={reveal}>
    <link rel="preload" as="font" type="font/woff2" href="/fonts/family-cinzel-latin-400.woff2" crossOrigin="anonymous" />
    <div className="fa-canvas">
      <div className="fa-art" aria-hidden="true" data-family-reveal><img src={ARTWORK} alt="" width="972" height="1618" loading="lazy" decoding="async" /></div>
      <FamilyArch />
      <div className="fa-landscape" aria-hidden="true" data-family-reveal><img src={ARTWORK} alt="" width="972" height="1618" loading="lazy" decoding="async" /></div>
      <div className="fa-content">
        <Lotus className="fa-top-lotus" data-family-reveal />
        <p className="fa-eyebrow" data-family-reveal>A UNION OF HEARTS & FAMILIES</p>
        <FamilyDivider diamond className="fa-top-line" />
        <h2 id="families-title" className="fa-heading" data-family-reveal><span>Together with</span>{' '}<span className="fa-heading-line">our <em>Families</em></span></h2>
        <FamilyDivider diamond className="fa-heading-divider" />
        <p className="fa-invitation" data-family-reveal>With the blessings of our parents, we warmly invite you to celebrate our wedding.</p>
        <FamilyGroup person={wedding.groom} role="groom" />
        <FamilyDivider className="fa-between" />
        <FamilyGroup person={wedding.bride} role="bride" />
        <FamilyDivider className="fa-after" />
        <p className="fa-closing" data-family-reveal>Your presence is our happiness.</p>
        <FamilyDivider className="fa-bottom-line" />
      </div>
    </div>
  </section>
}
