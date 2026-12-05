import { useLayoutEffect, useRef, useState } from 'react'
import { useAnimate } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]
const MOTION_STYLES = ['opacity', 'transform', 'filter', '--oh-ink-solid', '--oh-ink-edge']

function imageReady(image, signal) {
  return new Promise((resolve) => {
    const clean = () => { image.removeEventListener('load', loaded); image.removeEventListener('error', failed); signal.removeEventListener('abort', failed) }
    const failed = () => { clean(); resolve(false) }
    const loaded = async () => {
      clean()
      try { await image.decode() } catch { /* naturalWidth also verifies cached images when decode rejects. */ }
      resolve(image.naturalWidth > 0)
    }
    if (signal.aborted) { resolve(false); return }
    if (image.complete) { image.naturalWidth ? loaded() : failed(); return }
    image.addEventListener('load', loaded, { once: true })
    image.addEventListener('error', failed, { once: true })
    signal.addEventListener('abort', failed, { once: true })
  })
}

/** Preparation runs behind the introduction; playback waits for its crossfade. */
export function useHeroReveal({ enabled = true, onPrepared } = {}) {
  const [scope, animate] = useAnimate()
  const [phase, setPhase] = useState('waiting')
  const [prepared, setPrepared] = useState(false)
  const [monogramMissing, setMonogramMissing] = useState(false)
  const completed = useRef(false)
  const revealWasHeld = useRef(false)
  const preparedNotified = useRef(false)
  const preparedCallback = useRef(onPrepared)
  preparedCallback.current = onPrepared

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const readiness = new AbortController()
    let disposed = false, readinessTimer
    const prepare = async () => {
      const images = [...root.querySelectorAll('img[data-hero-critical]')]
      const fonts = document.fonts ? Promise.allSettled([
        document.fonts.load('400 1em "Cormorant Garamond"'),
        document.fonts.load('500 1em "Cormorant Garamond"'),
        document.fonts.load('600 1em "Cormorant Garamond"'),
        document.fonts.load('italic 400 1em "Cormorant Garamond"'),
      ]) : Promise.resolve()
      // An unavailable asset must never leave the invitation trapped behind its intro.
      await Promise.race([
        Promise.all([Promise.all(images.map((image) => imageReady(image, readiness.signal))), fonts]),
        new Promise((resolve) => { readinessTimer = window.setTimeout(resolve, 5000) }),
      ])
      if (disposed) return
      clearTimeout(readinessTimer)
      readiness.abort()
      if (images.some((image) => image.dataset.heroCritical === 'monogram' && image.complete && !image.naturalWidth)) setMonogramMissing(true)
      setPrepared(true)
      if (!preparedNotified.current) {
        preparedNotified.current = true
        preparedCallback.current?.()
      }
    }
    prepare()
    return () => { disposed = true; clearTimeout(readinessTimer); readiness.abort() }
  }, [scope])

  useLayoutEffect(() => {
    const root = scope.current
    if (!enabled) revealWasHeld.current = true
    if (!root || !enabled || !prepared) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let disposed = false, terminal = false, controls, watchdog, cancellationFrame
    const listeners = []
    const updatePhase = (value) => {
      root.dataset.phase = value
      root.dataset.revealComplete = String(value === 'complete')
      setPhase(value)
    }
    const finish = () => {
      if (disposed || terminal) return
      terminal = true
      completed.current = true
      clearTimeout(watchdog)
      cancelAnimationFrame(cancellationFrame)
      controls?.stop()
      for (const element of root.querySelectorAll('[data-hero-animate]')) {
        for (const property of MOTION_STYLES) element.style.removeProperty(property)
      }
      updatePhase('complete')
    }
    const motionPreference = () => { if (media.matches) finish() }
    media.addEventListener('change', motionPreference)

    if (media.matches || completed.current) finish()
    else {
      // This clock starts only after the intro releases playback, never behind it.
      watchdog = window.setTimeout(finish, 9000)
      const start = async () => {
        updatePhase('playing')
        // For an intro handoff, static artwork is already painted under the opaque
        // video. The dissolve itself reveals it, without a second opacity ramp.
        const artworkReveal = revealWasHeld.current ? [] : [
          ['.oh-paper', { opacity: [0, 1] }, { at: 0, duration: .7 }],
          ['.oh-ornamental-frame', { opacity: [0, 1] }, { at: 0, duration: .7 }],
          ['.oh-floral', { opacity: [0, 1], y: [5, 0] }, { at: .05, duration: .65 }],
          ['.oh-background-hands', { opacity: [0, 1] }, { at: .1, duration: 1.1 }],
          ['.oh-background-elements', { opacity: [0, 1], y: [6, 0] }, { at: .2, duration: 1.1 }],
          ['.oh-couple-layer', { opacity: [0, 1], y: [6, 0] }, { at: .3, duration: 1.1 }],
        ]
        controls = animate([
          ...artworkReveal,
          ['.oh-blessings', { opacity: [0, 1], y: [5, 0] }, { at: .4, duration: .8 }],
          ['.oh-monogram-ink', { opacity: [0, 1], scale: [.96, 1], '--oh-ink-solid': ['0%', '110%'], '--oh-ink-edge': ['18%', '145%'], filter: ['blur(1px) drop-shadow(0 0 0px rgba(190, 132, 34, 0))', 'blur(0px) drop-shadow(0 0 4px rgba(190, 132, 34, .12))', 'blur(0px) drop-shadow(0 0 0px rgba(190, 132, 34, 0))'] }, { at: .7, duration: 1.7 }],
          ['.oh-monogram-light-band', { x: ['0%', '500%'], opacity: [0, .1, 0] }, { at: 1.95, duration: .45 }],
          ['.oh-wedding-heading', { opacity: [0, 1], y: [6, 0] }, { at: 1.8, duration: .8 }],
          ['.oh-groom', { opacity: [0, 1], y: [7, 0] }, { at: 2.1, duration: .8 }],
          ['.oh-ampersand', { opacity: [0, 1], y: [5, 0] }, { at: 2.4, duration: .65 }],
          ['.oh-bride', { opacity: [0, 1], y: [7, 0] }, { at: 2.7, duration: .75 }],
          ['.oh-date', { opacity: [0, 1], y: [5, 0] }, { at: 3.1, duration: .7 }],
          ['.oh-location', { opacity: [0, 1], y: [5, 0] }, { at: 3.3, duration: .7 }],
          ['.oh-swipe', { opacity: [0, 1], y: [5, 0] }, { at: 3.9, duration: .6 }],
        ], { defaultTransition: { ease: EASE } })
        cancellationFrame = requestAnimationFrame(() => {
          for (const animation of root.getAnimations({ subtree: true })) {
            animation.addEventListener('cancel', finish, { once: true })
            listeners.push(() => animation.removeEventListener('cancel', finish))
          }
        })
        try { await controls; finish() } catch { finish() }
      }
      start().catch(finish)
    }
    return () => {
      disposed = true
      clearTimeout(watchdog)
      cancelAnimationFrame(cancellationFrame)
      listeners.forEach((remove) => remove())
      media.removeEventListener('change', motionPreference)
      controls?.stop()
    }
  }, [scope, animate, enabled, prepared])

  return { scope, phase, prepared, monogramMissing, setMonogramMissing }
}
