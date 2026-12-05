import { test, expect } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })

const audio = (page) => page.locator('audio')
const intro = (page) => page.locator('#wedding-intro')
const video = (page) => page.locator('video[src="/videos/wedding-intro.mp4"]')

function silentPCM(seconds = 60) {
  // A browser-only decoding fixture, never a replacement project soundtrack.
  const rate = 8000, samples = rate * seconds, wav = Buffer.alloc(44 + samples * 2)
  wav.write('RIFF', 0); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28)
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34)
  wav.write('data', 36); wav.writeUInt32LE(samples * 2, 40)
  return wav
}

async function fixture(page, { preference, blockUntilGesture = true } = {}) {
  await page.route('**/src/config/wedding.js', async (route) => {
    const response = await route.fetch(), body = await response.text()
    expect(body).toMatch(/music:\s*\{[^}]*\}/)
    await route.fulfill({ response, body: body.replace(/music:\s*\{[^}]*\}/,
      "music: { enabled: true, src: '/audio/wedding-music.mp3', volume: 0.35 }") })
  })
  await page.route('**/audio/wedding-music.mp3', (route) => route.fulfill({
    status: 200, contentType: 'audio/wav', body: silentPCM(),
  }))
  await page.addInitScript(({ preference, blockUntilGesture }) => {
    if (preference === undefined) localStorage.removeItem('wedding-sound-enabled')
    else localStorage.setItem('wedding-sound-enabled', String(preference))
    window.__music = { calls: [], pauses: [], loads: [], volume: [], gesture: false }
    const originalPlay = HTMLMediaElement.prototype.play
    const originalPause = HTMLMediaElement.prototype.pause
    const originalLoad = HTMLMediaElement.prototype.load
    window.addEventListener('pointerdown', () => { window.__music.gesture = true }, { capture: true })
    window.addEventListener('keydown', () => { window.__music.gesture = true }, { capture: true })
    HTMLMediaElement.prototype.play = function () {
      if (this.tagName !== 'AUDIO') return originalPlay.call(this)
      window.__music.calls.push({ at: performance.now(), current: this.currentTime, volume: this.volume,
        videoPlaying: Boolean(document.querySelector('video') && !document.querySelector('video').paused && document.querySelector('video').readyState >= 3),
        gesture: window.__music.gesture })
      if (blockUntilGesture && !window.__music.gesture) {
        return Promise.reject(new DOMException('Gesture required by the test browser', 'NotAllowedError'))
      }
      const result = originalPlay.call(this)
      result?.then(() => {
        const start = performance.now(), element = this
        const record = () => {
          window.__music.volume.push({ elapsed: performance.now() - start, volume: element.volume })
          if (performance.now() - start < 800) requestAnimationFrame(record)
        }
        requestAnimationFrame(record)
      }).catch(() => {})
      return result
    }
    HTMLMediaElement.prototype.pause = function () {
      if (this.tagName === 'AUDIO') window.__music.pauses.push({ at: performance.now(), current: this.currentTime })
      return originalPause.call(this)
    }
    HTMLMediaElement.prototype.load = function () {
      if (this.tagName === 'AUDIO') window.__music.loads.push({ at: performance.now(), current: this.currentTime })
      return originalLoad.call(this)
    }
  }, { preference, blockUntilGesture })
}

async function tapIntro(page) {
  const { width, height } = page.viewportSize()
  if (test.info().project.name === 'mobile') await page.touchscreen.tap(width / 2, height * .72)
  else await page.mouse.click(width / 2, height * .72)
}

async function openPlayingIntro(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  await expect.poll(() => video(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  await expect(audio(page)).toHaveCount(1)
}

async function unlockAudio(page) {
  await tapIntro(page)
  await expect.poll(() => audio(page).evaluate((element) => element.paused)).toBe(false)
  await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
}

test('fresh visits try the local soundtrack with the muted video and recover on the first tap', async ({ page }) => {
  await fixture(page)
  await openPlayingIntro(page)
  await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  const attempt = await page.evaluate(() => window.__music.calls[0])
  expect(attempt.gesture).toBe(false)
  expect(await video(page).evaluate((element) => element.muted)).toBe(true)
  expect(await audio(page).evaluate((element) => element.paused)).toBe(true)
  await expect(page.locator('.music-caption')).toHaveText('Sound off')
  await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'false')
  await unlockAudio(page)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
  await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'true')
  expect(await page.evaluate(() => window.__music.calls.at(-1).gesture)).toBe(true)
  await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  const media = await audio(page).evaluate((element) => ({ loop: element.loop, src: element.getAttribute('src'), controls: element.controls }))
  expect(media).toEqual({ loop: true, src: '/audio/wedding-music.mp3', controls: false })
  await expect.poll(() => audio(page).evaluate((element) => element.volume)).toBeCloseTo(.35, 2)
  const samples = await page.evaluate(() => window.__music.volume)
  expect(samples.some((sample) => sample.elapsed < 300 && sample.volume > 0 && sample.volume < .34)).toBe(true)
  expect(samples.some((sample) => sample.elapsed >= 450 && sample.elapsed <= 750 && Math.abs(sample.volume - .35) < .015)).toBe(true)
})

test('allowed autoplay starts without a guest gesture during the intro', async ({ page }) => {
  await fixture(page, { blockUntilGesture: false })
  await openPlayingIntro(page)
  await expect(audio(page)).toHaveJSProperty('paused', false)
  await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  expect(await page.evaluate(() => window.__music.calls[0].gesture)).toBe(false)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
})

test('music attempts autoplay immediately while the intro video is loading and retries on the first tap', async ({ page }) => {
  await fixture(page)
  let releaseVideo
  const delayedVideo = new Promise(resolve => { releaseVideo = resolve })
  await page.route('**/videos/wedding-intro.mp4', async route => {
    await delayedVideo
    await route.continue()
  })
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(audio(page)).toHaveCount(1)
    await expect(intro(page)).toHaveAttribute('data-state', 'playing')
    await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
    const initialAttempt = await page.evaluate(() => window.__music.calls[0])
    expect(initialAttempt.gesture).toBe(false)
    expect(initialAttempt.videoPlaying).toBe(false)
    await unlockAudio(page)
    const attempt = await page.evaluate(() => window.__music.calls.at(-1))
    expect(attempt.gesture).toBe(true)
    expect(attempt.videoPlaying).toBe(false)
    const calls = await page.evaluate(() => window.__music.calls.length)
    releaseVideo()
    await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
    expect(await page.evaluate(() => window.__music.calls.length)).toBe(calls)
    await expect(audio(page)).toHaveJSProperty('paused', false)
  } finally {
    releaseVideo()
  }
})

test('one audio element keeps playing across real video completion, the crossfade, hero reveal, closing and footer', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await fixture(page, { preference: true })
  await openPlayingIntro(page)
  await unlockAudio(page)
  await audio(page).evaluate((element) => {
    window.__persistentAudio = element
    window.__continuityStart = { time: element.currentTime, at: performance.now(), pauses: window.__music.pauses.length,
      calls: window.__music.calls.length, loads: window.__music.loads.length }
    window.__musicTimeline = []
    const record = () => {
      window.__musicTimeline.push({ time: element.currentTime, paused: element.paused, same: document.querySelector('audio') === element })
      if (!window.__stopMusicTimeline) requestAnimationFrame(record)
    }
    requestAnimationFrame(record)
  })
  await video(page).evaluate(async (element) => {
    // Use a real browser ended event; music is not sought or otherwise changed.
    element.currentTime = element.duration - .18
    await element.play()
  })
  await expect(intro(page)).toHaveAttribute('data-state', 'holding')
  await expect(intro(page)).toHaveAttribute('data-state', 'fading')
  expect(await audio(page).evaluate((element) => element.paused)).toBe(false)
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await expect(page.locator('#home')).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  for (const section of ['.families-section', '#celebrations', '#wedding', '#venue', '#save-the-date', '#closing', '#footer']) {
    const target = page.locator(section)
    await expect(target).toHaveCount(1)
    await target.scrollIntoViewIfNeeded()
    expect(await audio(page).evaluate((element) => element.paused)).toBe(false)
  }
  const result = await audio(page).evaluate((element) => {
    window.__stopMusicTimeline = true
    return { same: element === window.__persistentAudio, current: element.currentTime, start: window.__continuityStart,
      timeline: window.__musicTimeline, calls: window.__music.calls.length, pauses: window.__music.pauses.length,
      loads: window.__music.loads.length, elapsed: (performance.now() - window.__continuityStart.at) / 1000 }
  })
  expect(result.same).toBe(true)
  expect(result.pauses).toBe(result.start.pauses)
  expect(result.calls).toBe(result.start.calls)
  expect(result.loads).toBe(result.start.loads)
  expect(result.current - result.start.time).toBeGreaterThan(result.elapsed - .8)
  expect(result.timeline.every((sample) => sample.same && !sample.paused)).toBe(true)
  expect(result.timeline.every((sample, index) => index === 0 || sample.time >= result.timeline[index - 1].time)).toBe(true)
  await expect(audio(page)).toHaveCount(1)
  expect(errors).toEqual([])
})

test('a previous visit mute does not suppress the default-on attempt or first-tap playback', async ({ page }) => {
  await fixture(page, { preference: false })
  await openPlayingIntro(page)
  await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  await unlockAudio(page)
  expect(await video(page).evaluate((element) => element.muted)).toBe(true)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
  // Reading or migrating stale storage is unnecessary; the new visit owns its choice.
  expect(await page.evaluate(() => localStorage.getItem('wedding-sound-enabled'))).toBe('false')
})

test('manual mute remains respected by later intro taps, transitions, scrolling and clicks', async ({ page }) => {
  await fixture(page)
  await openPlayingIntro(page)
  await unlockAudio(page)
  await page.getByRole('button', { name: 'Pause background music', exact: true }).click()
  await expect(audio(page)).toHaveJSProperty('paused', true)
  const calls = await page.evaluate(() => window.__music.calls.length)
  const position = await audio(page).evaluate(element => element.currentTime)
  await tapIntro(page)
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await page.locator('#footer').scrollIntoViewIfNeeded()
  await page.locator('.ft-initials').click()
  await expect(page.getByRole('button', { name: 'Play background music', exact: true })).toBeVisible()
  expect(await page.evaluate(() => window.__music.calls.length)).toBe(calls)
  await expect(audio(page)).toHaveJSProperty('paused', true)
  expect(await audio(page).evaluate(element => element.currentTime)).toBeCloseTo(position, 2)
  await expect(page.locator('.music-caption')).toHaveText('Sound off')
})

test('the existing sound toggle pauses and resumes the same track from its current position', async ({ page }) => {
  await fixture(page)
  await openPlayingIntro(page)
  await unlockAudio(page)
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await page.locator('#footer').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Pause background music', exact: true }).click()
  const pausedAt = await audio(page).evaluate((element) => {
    window.__toggleAudio = element
    return element.currentTime
  })
  expect(pausedAt).toBeGreaterThan(.1)
  await expect(audio(page)).toHaveJSProperty('paused', true)
  await page.getByRole('button', { name: 'Play background music', exact: true }).click()
  await expect(audio(page)).toHaveJSProperty('paused', false)
  await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(pausedAt)
  expect(await audio(page).evaluate((element) => element === window.__toggleAudio)).toBe(true)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
})

test('reduced-motion entry still uses one playable soundtrack without requiring a video', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await fixture(page)
  await page.goto('/')
  await expect(intro(page)).toHaveCount(0)
  await expect(page.locator('video')).toHaveCount(0)
  await expect(audio(page)).toHaveCount(1)
  await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  await tapIntro(page)
  await expect(audio(page)).toHaveJSProperty('paused', false)
  await expect.poll(() => audio(page).evaluate((element) => element.volume)).toBeCloseTo(.35, 2)
})
