import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './opening-screen.css'

/** A quiet, user-initiated entrance; playback is started by the parent's click handler. */
export default function OpeningScreen({ onPlay, dismissing = false, starting = false, reducedMotion = false, onDismissed }) {
  const playButton = useRef(null)

  useEffect(() => {
    playButton.current?.focus({ preventScroll: true })
  }, [])

  return (
    <motion.section
      id="wedding-opening-screen"
      className="opening-screen"
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
      aria-owns="invitation-sound"
      data-state={dismissing ? 'fading' : 'waiting'}
      initial={false}
      animate={{ opacity: dismissing ? 0 : 1 }}
      transition={{ duration: reducedMotion ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (dismissing) onDismissed?.()
      }}
      style={{ pointerEvents: dismissing ? 'none' : 'auto' }}
    >
      <div className="opening-screen-paper">
        <div className="opening-screen-signature">
          <img
            className="opening-screen-monogram"
            src="/images/monogram.png"
            alt="Murali krishnan and Archana's golden M and A monogram"
            width="1254"
            height="1254"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="opening-screen-divider" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>
        </div>

        <button
          ref={playButton}
          className="opening-screen-play"
          type="button"
          disabled={dismissing || starting}
          aria-busy={starting}
          onClick={onPlay}
          aria-label="Play"
        >
          <svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true" focusable="false">
            <path d="M1 1.2 10 6.5 1 11.8Z" fill="currentColor" />
          </svg>
          <span>Play</span>
        </button>
      </div>
    </motion.section>
  )
}
