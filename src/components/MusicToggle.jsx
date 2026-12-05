import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Music2, Pause, VolumeX } from 'lucide-react'
import { wedding } from '../config/wedding'
import { getSoundPreference, setSoundPreference } from '../lib/soundPreference'

const FADE_IN_MS = 500

function MusicToggle({ notify, playbackReady = false, soundEnabled, onSoundChange }, controller) {
  const audio = useRef(null)
  const fadeFrame = useRef(null)
  const playbackRequest = useRef(0)
  const pendingPlay = useRef(false)
  const mounted = useRef(false)
  const mediaFailed = useRef(false)
  const [localSoundEnabled, setLocalSoundEnabled] = useState(getSoundPreference)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const enabled = typeof soundEnabled === 'boolean' ? soundEnabled : localSoundEnabled
  const configured = Boolean(wedding.music.enabled && wedding.music.src)
  const available = configured && !failed
  const targetVolume = Math.min(1, Math.max(0, wedding.music.volume ?? 0.35))
  const gestureUnlocked = useRef(false)
  const soundAllowed = useRef(false)
  const playbackAllowed = useRef(false)
  soundAllowed.current = available && enabled
  playbackAllowed.current = soundAllowed.current && (playbackReady || gestureUnlocked.current)

  const cancelFade = useCallback(() => {
    if (fadeFrame.current !== null) cancelAnimationFrame(fadeFrame.current)
    fadeFrame.current = null
  }, [])

  const stopAudio = useCallback(() => {
    playbackRequest.current += 1
    pendingPlay.current = false
    cancelFade()
    if (audio.current) {
      audio.current.pause()
      audio.current.volume = 0
    }
    if (mounted.current) setPlaying(false)
  }, [cancelFade])

  const startAudio = useCallback(() => {
    const element = audio.current
    if (!element || !playbackAllowed.current || pendingPlay.current) return
    // Renders and intro state changes must never restart or fade an active song.
    if (!element.paused && !element.ended) return

    const request = ++playbackRequest.current
    pendingPlay.current = true
    cancelFade()
    element.volume = 0

    const beginFade = () => {
      if (request !== playbackRequest.current || !playbackAllowed.current || !mounted.current) return
      pendingPlay.current = false
      setPlaying(true)
      const startedAt = performance.now()
      const fadeIn = now => {
        if (request !== playbackRequest.current || !playbackAllowed.current || !mounted.current) return
        const progress = Math.min(1, Math.max(0, (now - startedAt) / FADE_IN_MS))
        element.volume = targetVolume * progress
        if (progress < 1) fadeFrame.current = requestAnimationFrame(fadeIn)
        else fadeFrame.current = null
      }
      fadeFrame.current = requestAnimationFrame(fadeIn)
    }

    const blocked = () => {
      if (request !== playbackRequest.current) return
      pendingPlay.current = false
      if (mounted.current) setPlaying(false)
      // The gesture listeners below retry without changing the sound preference.
    }

    try {
      // Call play synchronously so a tap can satisfy mobile autoplay policies.
      const result = element.play()
      if (result?.then) result.then(beginFade, blocked)
      else beginFade()
    } catch {
      blocked()
    }
  }, [cancelFade, targetVolume])

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      stopAudio()
    }
  }, [stopAudio])

  useEffect(() => {
    // The explicit Play gesture unlocks this persistent player for the visit.
    if (available && enabled && (playbackReady || gestureUnlocked.current)) startAudio()
    else stopAudio()
    // Playback belongs to the invitation, rather than the video or visible section.
  }, [available, enabled, playbackReady, startAudio, stopAudio])

  useEffect(() => {
    const resumeOnGesture = event => {
      if (event.target instanceof Element && event.target.closest('.music-button')) return
      if (event.type === 'keydown' && (event.repeat || event.ctrlKey || event.metaKey || event.altKey)) return
      if (!soundAllowed.current || !playbackAllowed.current) return
      // Retry synchronously inside the first gesture, while mobile browsers
      // still allow it to unlock audible playback.
      gestureUnlocked.current = true
      playbackAllowed.current = true
      if (audio.current?.paused) startAudio()
    }
    const retryWithIntro = event => {
      if (!(event.target instanceof Element) || !event.target.matches('.wedding-intro-video')) return
      // A blocked initial attempt may succeed once the intro is active. This
      // never touches an already-playing song or overrides a guest's mute.
      if (playbackAllowed.current && audio.current?.paused) startAudio()
    }
    document.addEventListener('pointerdown', resumeOnGesture, true)
    document.addEventListener('touchend', resumeOnGesture, true)
    document.addEventListener('click', resumeOnGesture, true)
    document.addEventListener('keydown', resumeOnGesture, true)
    document.addEventListener('playing', retryWithIntro, true)
    return () => {
      document.removeEventListener('pointerdown', resumeOnGesture, true)
      document.removeEventListener('touchend', resumeOnGesture, true)
      document.removeEventListener('click', resumeOnGesture, true)
      document.removeEventListener('keydown', resumeOnGesture, true)
      document.removeEventListener('playing', retryWithIntro, true)
    }
  }, [startAudio])

  const updatePreference = nextEnabled => {
    setSoundPreference(nextEnabled)
    soundAllowed.current = available && nextEnabled
    playbackAllowed.current = soundAllowed.current && (playbackReady || gestureUnlocked.current)
    if (typeof soundEnabled !== 'boolean') setLocalSoundEnabled(nextEnabled)
    onSoundChange?.(nextEnabled)
  }

  const toggle = () => {
    if (!available || !audio.current) return
    if (playing || pendingPlay.current) {
      playbackAllowed.current = false
      stopAudio()
      updatePreference(false)
      return
    }
    gestureUnlocked.current = true
    updatePreference(true)
    startAudio()
  }

  useImperativeHandle(controller, () => ({
    startFromGesture() {
      if (!available || !audio.current) return
      gestureUnlocked.current = true
      updatePreference(true)
      // Do not defer play() to an effect: iOS needs the original Play click.
      startAudio()
    },
  }))

  return <div className="music-control">
    {configured && <audio ref={audio} src={wedding.music.src} loop preload="auto" onPlaying={() => {
      if (playbackAllowed.current) setPlaying(true)
      else stopAudio()
    }} onPause={() => setPlaying(false)} onError={() => {
      if (mediaFailed.current) return
      mediaFailed.current = true
      stopAudio()
      setFailed(true)
      notify?.('Music is unavailable. Please enjoy the invitation.')
    }} />}
    <button className={`music-button ${playing ? 'is-playing' : ''}`} onClick={toggle} disabled={!available} aria-label={available ? (playing ? 'Pause background music' : 'Play background music') : 'Background music is not available'} title={available ? (playing ? 'Pause music' : 'Play music') : 'Background music unavailable'} aria-pressed={playing}>
      {!available ? <VolumeX size={19} /> : playing ? <Pause size={19} /> : <Music2 size={19} />}
    </button>
    <span className="music-caption">{available ? (playing ? 'Sound on' : 'Sound off') : 'Sound off'}</span>
  </div>
}

export default forwardRef(MusicToggle)
