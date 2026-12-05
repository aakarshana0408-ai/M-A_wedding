import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import WeddingHero from './components/hero/WeddingHero'
import Opening from './components/Opening'
import SaveTheDate from './components/save-date/SaveTheDate'
import MusicToggle from './components/MusicToggle'
import ShareDialog from './components/ShareDialog'
import { Families, Celebrations, Venue, Closing, Footer } from './components/Sections'
import { wedding } from './config/wedding'
import { shareInvitation } from './lib/share'
import { getSoundPreference } from './lib/soundPreference'
import './components/music.css'

export default function App() {
  const [introVisible, setIntroVisible] = useState(true)
  const [openingStarted, setOpeningStarted] = useState(false)
  const [heroRevealEnabled, setHeroRevealEnabled] = useState(false)
  const [heroPrepared, setHeroPrepared] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(getSoundPreference)
  const [toast, setToast] = useState('')
  const [manualShare, setManualShare] = useState(null)
  const main = useRef(null)
  const timer = useRef(null)
  const shareTrigger = useRef(null)
  const music = useRef(null)
  const notify = useCallback((message) => {
    clearTimeout(timer.current)
    setToast(message)
    timer.current = setTimeout(() => setToast(''), 4500)
  }, [])
  const prepareHero = useCallback(() => setHeroPrepared(true), [])
  const startInvitation = useCallback(() => {
    // Called directly by Play: keep this synchronous to retain mobile activation.
    music.current?.startFromGesture()
    setOpeningStarted(true)
  }, [])
  const revealHero = useCallback(() => {
    setHeroRevealEnabled(true)
  }, [])
  const completeIntro = useCallback(() => {
    setIntroVisible(false)
    requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
  }, [])
  useLayoutEffect(() => {
    if (!manualShare && !(introVisible && !heroRevealEnabled)) return
    const root = document.documentElement, body = document.body
    const previous = { rootOverflow: root.style.overflow, bodyOverflow: body.style.overflow, touchAction: body.style.touchAction, paddingRight: body.style.paddingRight }
    const scrollbar = window.innerWidth - root.clientWidth
    if (scrollbar > 0) body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + scrollbar}px`
    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    body.style.touchAction = 'none'
    return () => {
      root.style.overflow = previous.rootOverflow
      body.style.overflow = previous.bodyOverflow
      body.style.touchAction = previous.touchAction
      body.style.paddingRight = previous.paddingRight
    }
  }, [manualShare, introVisible, heroRevealEnabled])
  useLayoutEffect(() => {
    if (introVisible) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  useEffect(() => {
    for (const [key, value] of Object.entries(wedding.theme)) document.documentElement.style.setProperty(`--${key}`, value)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])
  const share = async () => {
    shareTrigger.current = document.activeElement
    const result = await shareInvitation({ title: `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding Invitation`, text: wedding.messages.share, url: wedding.site.url })
    if (result.status === 'copied') notify('Invitation link copied')
    if (result.status === 'shared') notify('Thank you for sharing our invitation.')
    if (result.status === 'unavailable') setManualShare(result.text)
  }
  const closeShare = () => {
    setManualShare(null)
    requestAnimationFrame(() => shareTrigger.current?.focus?.({ preventScroll: true }))
  }
  return <>
    <div inert={manualShare || introVisible ? true : undefined} aria-hidden={manualShare || introVisible ? true : undefined}>
      <a href="#main-content" className="skip-link">Skip to invitation</a>
      <main id="main-content" ref={main} tabIndex={-1}>
        <WeddingHero revealEnabled={heroRevealEnabled} onPrepared={prepareHero} /><Families /><Celebrations notify={notify} /><Venue /><SaveTheDate notify={notify} /><Closing />
      </main>
      <Footer onShare={share} />
    </div>
    <div className="toast-region" role="status" aria-live="polite"><AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Check size={17} />{toast}</motion.div>}</AnimatePresence></div>
    {manualShare && <ShareDialog text={manualShare} onClose={closeShare} />}
    {introVisible && <Opening prepared={heroPrepared} onPlayRequest={startInvitation} onReveal={revealHero} onComplete={completeIntro} />}
    <div id="invitation-sound" className="persistent-sound" data-intro-active={introVisible} hidden={!openingStarted} inert={manualShare || !openingStarted ? true : undefined} aria-hidden={manualShare || !openingStarted ? true : undefined}>
      <MusicToggle ref={music} notify={notify} playbackReady={openingStarted} soundEnabled={soundEnabled} onSoundChange={setSoundEnabled} />
    </div>
  </>
}
