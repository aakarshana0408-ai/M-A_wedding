import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './opening.css'

const VIDEO_SOURCE = '/videos/wedding-intro.mp4'
const POSTER_SOURCE = '/videos/wedding-intro-poster.webp'
// A balanced dissolve gives both scenes equal time; a strong ease-out looks like a cut.
const DISSOLVE_EASE = [0.45, 0, 0.55, 1]

/** Keep one video surface and its final decoded frame throughout the crossfade. */
export default function Opening({ prepared, onPlaybackStart, onReveal, onComplete }) {
  const video = useRef(null)
  const heldFrame = useRef(null)
  const skip = useRef(null)
  const holdTimer = useRef(null)
  const startupTimer = useRef(null)
  const stallTimer = useRef(null)
  const finishRequested = useRef(false)
  const fadeStarted = useRef(false)
  const completed = useRef(false)
  const playbackStarted = useRef(false)
  const callbacks = useRef({ onPlaybackStart, onReveal, onComplete })
  const [phase, setPhase] = useState('playing')
  const [readyToFade, setReadyToFade] = useState(false)
  const [frameReady, setFrameReady] = useState(false)
  const [frameHeld, setFrameHeld] = useState(false)
  callbacks.current = { onPlaybackStart, onReveal, onComplete }

  const clearTimers = useCallback(() => {
    clearTimeout(holdTimer.current)
    clearTimeout(startupTimer.current)
    clearTimeout(stallTimer.current)
  }, [])

  const silenceVideo = useCallback(() => {
    if (video.current) {
      video.current.pause()
      video.current.muted = true
    }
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
      // Some mobile browsers release a video's compositor surface at ended.
      // One exact decoded-frame snapshot keeps that surface stable during the fade.
      setFrameHeld(true)
    } catch { /* Keep the original video/poster surface if a snapshot is unavailable. */ }
  }, [])

  const requestFinish = useCallback((reason) => {
    if (finishRequested.current) return
    finishRequested.current = true
    clearTimers()
    holdDecodedFrame()
    // The soundtrack lives outside this overlay and keeps playing throughout.
    silenceVideo()
    callbacks.current.onPlaybackStart?.()
    setPhase('holding')
    if (reason === 'ended') {
      holdTimer.current = window.setTimeout(() => setReadyToFade(true), 300)
    } else {
      setReadyToFade(true)
    }
  }, [clearTimers, holdDecodedFrame, silenceVideo])

  useEffect(() => {
    const media = video.current
    let disposed = false
    skip.current?.focus({ preventScroll: true })
    // Failure watchdogs never control normal completion: that uses ended.
    startupTimer.current = window.setTimeout(() => requestFinish('unavailable'), 8000)
    const play = async () => {
      if (finishRequested.current || !media) return
      media.muted = true
      try {
        await media.play()
      } catch {
        if (disposed || finishRequested.current) return
        requestFinish('unavailable')
      }
    }
    play()
    return () => {
      disposed = true
      clearTimers()
      media?.pause()
    }
  }, [clearTimers, requestFinish])

  useEffect(() => {
    if (!prepared || !readyToFade || fadeStarted.current) return
    fadeStarted.current = true
    silenceVideo()
    setPhase('fading')
    callbacks.current.onReveal()
  }, [prepared, readyToFade, silenceVideo])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduceMotion = () => {
      if (!media.matches || completed.current) return
      completed.current = true
      clearTimers()
      silenceVideo()
      callbacks.current.onReveal()
      callbacks.current.onComplete()
    }
    media.addEventListener('change', reduceMotion)
    reduceMotion()
    return () => media.removeEventListener('change', reduceMotion)
  }, [clearTimers, silenceVideo])

  useEffect(() => {
    const navigateIntro = event => {
      if (event.key === 'Escape') requestFinish('skip')
      if (event.key !== 'Tab') return
      const controls = [skip.current, document.querySelector('#invitation-sound button:not(:disabled)')]
        .filter(element => element && !element.disabled)
      if (!controls.length) return
      event.preventDefault()
      const current = controls.indexOf(document.activeElement)
      const next = (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length
      controls[next].focus({ preventScroll: true })
    }
    document.addEventListener('keydown', navigateIntro)
    return () => document.removeEventListener('keydown', navigateIntro)
  }, [requestFinish])

  const markProgress = () => {
    if (finishRequested.current) return
    clearTimeout(startupTimer.current)
    clearTimeout(stallTimer.current)
    setFrameReady(true)
    stallTimer.current = window.setTimeout(() => requestFinish('unavailable'), 12000)
  }

  const beginPlayback = () => {
    markProgress()
    if (playbackStarted.current) return
    playbackStarted.current = true
    callbacks.current.onPlaybackStart?.()
  }

  const finishCrossfade = () => {
    if (phase !== 'fading' || completed.current) return
    completed.current = true
    callbacks.current.onComplete()
  }

  return <motion.section
    id="wedding-intro"
    className="wedding-intro"
    data-state={phase}
    role="dialog"
    aria-modal="true"
    aria-label="Wedding invitation introduction"
    aria-owns="invitation-sound"
    initial={false}
    animate={{ opacity: phase === 'fading' ? 0 : 1 }}
    transition={{ duration: 1.5, ease: DISSOLVE_EASE }}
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
        autoPlay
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
      <button ref={skip} className="wedding-intro-skip" onClick={() => requestFinish('skip')} disabled={phase === 'fading'}>
        Skip intro
      </button>
    </div>
  </motion.section>
}
