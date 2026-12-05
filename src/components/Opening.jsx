import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import OpeningScreen from './OpeningScreen'
import './opening.css'

const VIDEO_SOURCE = '/videos/wedding-intro.mp4'
const POSTER_SOURCE = '/videos/wedding-intro-poster.webp'
const DISSOLVE_EASE = [.45, 0, .55, 1]

/** One preloaded video and one held frame, unlocked together with the soundtrack by Play. */
export default function Opening({ prepared, onPlayRequest, onReveal, onComplete }) {
  const reduced = useReducedMotion()
  const video = useRef(null)
  const heldFrame = useRef(null)
  const skip = useRef(null)
  const holdTimer = useRef(null)
  const startupTimer = useRef(null)
  const stallTimer = useRef(null)
  const playRequested = useRef(false)
  const videoUnavailable = useRef(false)
  const finishRequested = useRef(false)
  const fadeStarted = useRef(false)
  const completed = useRef(false)
  const callbacks = useRef({ onPlayRequest, onReveal, onComplete })
  const [phase, setPhase] = useState('waiting')
  const [coverVisible, setCoverVisible] = useState(true)
  const [coverDismissing, setCoverDismissing] = useState(false)
  const [readyToFade, setReadyToFade] = useState(false)
  const [frameReady, setFrameReady] = useState(false)
  const [frameHeld, setFrameHeld] = useState(false)
  callbacks.current = { onPlayRequest, onReveal, onComplete }

  const clearTimers = useCallback(() => {
    clearTimeout(holdTimer.current)
    clearTimeout(startupTimer.current)
    clearTimeout(stallTimer.current)
  }, [])

  const silenceVideo = useCallback(() => {
    if (!video.current) return
    video.current.pause()
    video.current.muted = true
  }, [])

  const holdDecodedFrame = useCallback(() => {
    const media = video.current, canvas = heldFrame.current
    if (!canvas || !media || media.readyState < 2 || !media.videoWidth) return
    try {
      canvas.width = media.videoWidth
      canvas.height = media.videoHeight
      const context = canvas.getContext('2d', { alpha: false })
      if (!context) return
      context.drawImage(media, 0, 0, canvas.width, canvas.height)
      setFrameHeld(true)
    } catch { /* The original video and poster remain available underneath. */ }
  }, [])

  const requestFinish = useCallback((reason) => {
    // Preloading can fail before a guest presses Play. Never dismiss their opening screen.
    if (!playRequested.current) { videoUnavailable.current = true; return }
    if (finishRequested.current) return
    finishRequested.current = true
    clearTimers()
    holdDecodedFrame()
    silenceVideo()
    setCoverDismissing(true)
    setPhase('holding')
    if (reason === 'ended' && !reduced) {
      holdTimer.current = window.setTimeout(() => setReadyToFade(true), 300)
    } else {
      setReadyToFade(true)
    }
  }, [clearTimers, holdDecodedFrame, reduced, silenceVideo])

  const playInvitation = () => {
    if (playRequested.current) return
    playRequested.current = true
    setPhase('starting')
    // Both play() requests are made synchronously in this same trusted click.
    // Neither a React effect nor an awaited promise sits between the two calls.
    callbacks.current.onPlayRequest?.()
    startupTimer.current = window.setTimeout(() => requestFinish('unavailable'), 8000)
    const media = video.current
    if (!media || videoUnavailable.current) { requestFinish('unavailable'); return }
    media.muted = true
    try {
      if (media.currentTime !== 0) media.currentTime = 0
      const playback = media.play()
      playback?.catch(() => requestFinish('unavailable'))
    } catch { requestFinish('unavailable') }
  }

  useEffect(() => {
    const media = video.current
    return () => { clearTimers(); media?.pause() }
  }, [clearTimers])

  useEffect(() => {
    if (!prepared || !readyToFade || fadeStarted.current) return
    fadeStarted.current = true
    silenceVideo()
    setPhase('fading')
    // The incoming artwork is prepared, while its foreground still waits for the dissolve.
  }, [prepared, readyToFade, silenceVideo])

  useEffect(() => {
    if (!coverVisible && phase === 'playing') skip.current?.focus({ preventScroll: true })
  }, [coverVisible, phase])

  useEffect(() => {
    const navigateIntro = event => {
      if (event.key === 'Escape' && playRequested.current) {
        event.preventDefault()
        requestFinish('skip')
      }
      if (event.key !== 'Tab') return
      const primary = coverVisible
        ? document.querySelector('#wedding-opening-screen button:not(:disabled)')
        : skip.current
      const controls = [primary, document.querySelector('#invitation-sound button:not(:disabled)')]
        .filter(element => element && !element.disabled && !element.closest('[hidden], [inert]'))
      if (!controls.length) return
      event.preventDefault()
      const current = controls.indexOf(document.activeElement)
      controls[(current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length].focus({ preventScroll: true })
    }
    document.addEventListener('keydown', navigateIntro)
    return () => document.removeEventListener('keydown', navigateIntro)
  }, [coverVisible, requestFinish])

  const markProgress = () => {
    if (!playRequested.current || finishRequested.current) return
    clearTimeout(startupTimer.current)
    clearTimeout(stallTimer.current)
    setFrameReady(true)
    stallTimer.current = window.setTimeout(() => requestFinish('unavailable'), 12000)
  }

  const beginPlayback = () => {
    if (!playRequested.current || finishRequested.current) return
    markProgress()
    setPhase('playing')
    // Only dissolve the opening sheet once a decoded video frame can replace it.
    setCoverDismissing(true)
  }

  const finishCrossfade = () => {
    if (phase !== 'fading' || completed.current) return
    completed.current = true
    callbacks.current.onReveal()
    callbacks.current.onComplete()
  }

  return <motion.section
    id="wedding-intro"
    className="wedding-intro"
    data-state={phase}
    role={coverVisible ? undefined : 'dialog'}
    aria-modal={coverVisible ? undefined : true}
    aria-label={coverVisible ? undefined : 'Wedding invitation introduction'}
    aria-owns={coverVisible ? undefined : 'invitation-sound'}
    initial={false}
    animate={{ opacity: phase === 'fading' ? 0 : 1 }}
    transition={{ duration: reduced ? 0 : 1, ease: DISSOLVE_EASE }}
    onAnimationComplete={finishCrossfade}
  >
    <link rel="preload" as="image" href={POSTER_SOURCE} />
    <div className="wedding-intro-film">
      <img className="wedding-intro-poster" src={POSTER_SOURCE} width="720" height="1280" alt="" fetchPriority="high" />
      <video
        ref={video}
        className="wedding-intro-video"
        data-frame-ready={frameReady}
        src={VIDEO_SOURCE}
        poster={POSTER_SOURCE}
        playsInline
        muted
        controls={false}
        loop={false}
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofullscreen noremoteplayback"
        tabIndex={-1}
        aria-label="Cinematic wedding invitation introduction"
        onLoadedData={() => setFrameReady(true)}
        onPlaying={beginPlayback}
        onTimeUpdate={markProgress}
        onEnded={() => requestFinish('ended')}
        onError={() => requestFinish('unavailable')}
      />
      <canvas ref={heldFrame} className="wedding-intro-held-frame" data-frame-held={frameHeld} aria-hidden="true" />
      <button ref={skip} className="wedding-intro-skip" hidden={coverVisible} onClick={() => requestFinish('skip')} disabled={phase === 'fading'}>
        Skip intro
      </button>
    </div>
    {coverVisible && <OpeningScreen onPlay={playInvitation} starting={phase === 'starting'} dismissing={coverDismissing} reducedMotion={Boolean(reduced)} onDismissed={() => setCoverVisible(false)} />}
  </motion.section>
}
