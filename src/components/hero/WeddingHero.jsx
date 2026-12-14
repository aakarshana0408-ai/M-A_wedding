import { useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import serif400 from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url'
import serif500 from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2?url'
import serif600 from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2?url'
import serifItalic from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2?url'
import { wedding } from '../../config/wedding'
import { OrnamentalFrame, DivineBlessingSymbols } from './HeroOrnaments'
import { MONOGRAM_SOURCE, MonogramArtwork } from './Monogram'
import { FallingPetals } from './FallingPetals'
import { useHeroReveal } from './useHeroReveal'
import './wedding-hero.css'

function HeroPreloads() {
  return <>
    {[MONOGRAM_SOURCE, wedding.hero.assets.jasmine, wedding.hero.assets.background, wedding.hero.assets.couple].map((src) => <link key={src} rel="preload" as="image" href={src} fetchPriority="high" />)}
    {[serif400, serif500, serif600, serifItalic].map((src) => <link key={src} rel="preload" as="font" type="font/woff2" href={src} crossOrigin="anonymous" />)}
  </>
}

function FloralCorners() {
  return <div className="oh-floral-corners" aria-hidden="true">
    {['left', 'right'].map((side) => <div key={side} className={`oh-floral oh-floral-${side}`} data-hero-animate><img src={wedding.hero.assets.jasmine} data-hero-critical="floral" alt="" width="960" height="640" fetchPriority="high" /></div>)}
  </div>
}

function BackgroundElements() {
  return <div className="oh-background-layers" aria-hidden="true">
    <div className="oh-background-hands" data-hero-animate><img src={wedding.hero.assets.background} data-hero-critical="background" alt="" width="941" height="1672" /></div>
    <div className="oh-background-elements" data-hero-animate><img src={wedding.hero.assets.background} alt="" width="941" height="1672" /></div>
  </div>
}

function CoupleNames() {
  return <div className="oh-names">
    <p className="oh-wedding-heading" data-hero-animate>THE WEDDING OF</p>
    <h1 id="hero-title" className="oh-couple-names">
      <span className="oh-name-window"><span className="oh-groom" data-hero-animate>{wedding.couple.groom}</span></span>
      <span className="oh-ampersand" data-hero-animate>&</span>
      <span className="oh-name-window"><span className="oh-bride" data-hero-animate>{wedding.couple.bride}</span></span>
    </h1>
  </div>
}

function WeddingDetails() {
  const date = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', month: 'short', day: '2-digit', year: 'numeric', timeZone: wedding.timezone,
  }).formatToParts(new Date(wedding.date)).map(({ type, value }) => [type, value]))
  const separator = <svg className="oh-date-separator" viewBox="0 0 8 46" fill="none" aria-hidden="true" focusable="false">
    <path d="M4 0V46M4 7L6 10L4 13L2 10ZM4 19L6.5 23L4 27L1.5 23ZM4 33L6 36L4 39L2 36Z" stroke="currentColor" strokeWidth=".65" />
    <path d="M4 21L5.3 23L4 25L2.7 23Z" fill="currentColor" />
  </svg>
  return <div className="oh-details">
    <time className="oh-date" dateTime={wedding.date} data-hero-animate>
      <span className="oh-date-readable">{date.weekday}, {wedding.dateLabel}</span>
      <span className="oh-date-weekday" aria-hidden="true">{date.weekday}</span>
      <span className="oh-date-row" aria-hidden="true">
        <span className="oh-date-month">{date.month}</span>{separator}
        <span className="oh-date-number">{date.day}</span>{separator}
        <span className="oh-date-year">{date.year}</span>
      </span>
      <svg className="oh-date-divider" viewBox="0 0 240 22" fill="none" aria-hidden="true" focusable="false">
        <path d="M0 13H101M139 13H240" stroke="currentColor" strokeWidth=".7" />
        <g transform="translate(120 0) scale(.65)" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 23C-10 17-10 8 0 0C10 8 10 17 0 23ZM0 23C-13 23-20 16-20 7C-9 7-2 14 0 23ZM0 23C13 23 20 16 20 7C9 7 2 14 0 23Z" />
          <path d="M0 23C-15 28-25 22-29 15C-17 12-6 16 0 23ZM0 23C15 28 25 22 29 15C17 12 6 16 0 23ZM-14 27C-5 30 5 30 14 27" />
        </g>
      </svg>
    </time>
    <p className="oh-location" data-hero-animate>{wedding.venue.displayLocation}</p>
  </div>
}

function CoupleIllustration() {
  return <div className="oh-illustration-scene">
    <div className="oh-couple-layer" data-hero-animate><img className="oh-couple" data-hero-critical="couple" src={wedding.hero.assets.couple} alt="A Tamil bride in a golden silk saree and jasmine braid and a groom in an ivory veshti seated together, viewed from behind." width="1200" height="800" decoding="async" fetchPriority="high" /></div>
  </div>
}

export default function WeddingHero({ onVisibilityChange, revealEnabled = true, onPrepared }) {
  const { scope, phase, prepared, monogramMissing, setMonogramMissing } = useHeroReveal({ enabled: revealEnabled, onPrepared })
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => onVisibilityChange?.(entry.isIntersecting), { threshold: 0 })
    if (scope.current) observer.observe(scope.current)
    return () => observer.disconnect()
  }, [scope, onVisibilityChange])
  const continueInvitation = () => {
    const next = scope.current?.nextElementSibling
    if (next) window.scrollTo({ top: window.scrollY + next.getBoundingClientRect().top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const palette = Object.fromEntries(Object.entries(wedding.hero.colors).map(([key, value]) => [`--oh-${key}`, value]))

  return <section ref={scope} id="home" className="oh-hero" aria-labelledby="hero-title" data-phase={phase} data-prepared={prepared} data-reveal-enabled={revealEnabled} data-reveal-complete={phase === 'complete'} style={palette}>
    <HeroPreloads />
    <div className="oh-canvas">
      <div className="oh-paper" aria-hidden="true" data-hero-animate />
      <BackgroundElements />
      <OrnamentalFrame />
      <FloralCorners />
      {phase === 'complete' && <FallingPetals />}
      <div className="oh-blessings" role="group" aria-label="With divine blessings of Shiva and Parvati, Ganesha, and Murugan" data-hero-animate><DivineBlessingSymbols /></div>
      <MonogramArtwork unavailable={monogramMissing} onError={() => setMonogramMissing(true)} />
      <CoupleNames />
      <WeddingDetails />
      <div className="oh-hero-bottom">
        <button className="oh-swipe" type="button" tabIndex={phase === 'complete' ? 0 : -1} onClick={continueInvitation} data-hero-animate>
          <span>Scroll to Explore</span>
          <span className="oh-swipe-chevrons" aria-hidden="true">
            <ChevronDown strokeWidth={1.4} />
            <ChevronDown strokeWidth={1.4} />
          </span>
        </button>
        <CoupleIllustration />
      </div>
    </div>
  </section>
}
