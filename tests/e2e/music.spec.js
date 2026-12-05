import { test, expect } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })
const audio = page => page.locator('audio')
const intro = page => page.locator('#wedding-intro')
const opening = page => page.locator('#wedding-opening-screen')
const video = page => page.locator('video[src="/videos/wedding-intro.mp4"]')

function silentPCM(seconds = 60) {
  // Browser decoding fixture only; the project's actual soundtrack is preserved.
  const rate = 8000, samples = rate * seconds, wav = Buffer.alloc(44 + samples * 2)
  wav.write('RIFF', 0); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28)
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34)
  wav.write('data', 36); wav.writeUInt32LE(samples * 2, 40)
  return wav
}

async function fixture(page, { preference } = {}) {
  await page.route('**/audio/wedding-music.mp3', route => route.fulfill({
    status: 200, contentType: 'audio/wav', body: silentPCM(),
  }))
  await page.addInitScript(({ preference }) => {
    if (preference === undefined) localStorage.removeItem('wedding-sound-enabled')
    else localStorage.setItem('wedding-sound-enabled', String(preference))
    window.__music = { calls: [], pauses: [], loads: [], volume: [], playClick: false, clicks: 0 }
    const originalPlay = HTMLMediaElement.prototype.play
    const originalPause = HTMLMediaElement.prototype.pause
    const originalLoad = HTMLMediaElement.prototype.load
    window.addEventListener('click', event => {
      if (!(event.target instanceof Element) || !event.target.closest('#wedding-opening-screen button')) return
      window.__music.clicks++
      window.__music.playClick = true
      // A browser can drain microtasks between native capture listeners and
      // React's delegated handler. The separate dispatch test below verifies
      // true synchronous calls; this scope models a trusted click's task.
      setTimeout(() => { window.__music.playClick = false }, 0)
    }, { capture: true })
    HTMLMediaElement.prototype.play = function () {
      window.__music.calls.push({ tag: this.tagName, at: performance.now(), current: this.currentTime,
        volume: this.volume, playClick: window.__music.playClick, activation: navigator.userActivation?.isActive })
      if (this.tagName === 'AUDIO' && !window.__music.playClick && !window.__music.audioUnlocked) {
        return Promise.reject(new DOMException('Audio must start directly in Play', 'NotAllowedError'))
      }
      if (this.tagName === 'AUDIO' && window.__music.playClick) window.__music.audioUnlocked = true
      const result = originalPlay.call(this)
      if (this.tagName === 'AUDIO') result?.then(() => {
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
  }, { preference })
}

async function openPlayingIntro(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
  await expect(audio(page)).toHaveCount(1)
  expect(await page.evaluate(() => window.__music.calls.length)).toBe(0)
  const play = opening(page).getByRole('button', { name: 'Play', exact: true })
  if (test.info().project.name === 'mobile') await play.tap()
  else await play.click()
  await expect(audio(page)).toHaveJSProperty('paused', false)
  await expect.poll(() => audio(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
  await expect(opening(page)).toHaveCount(0, { timeout: 10000 })
  await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
}

async function tapIntro(page) {
  const { width, height } = page.viewportSize()
  if (test.info().project.name === 'mobile') await page.touchscreen.tap(width / 2, height * .72)
  else await page.mouse.click(width / 2, height * .72)
}

test('one Play click synchronously starts video and audio, with no second tap and truthful Sound on state', async ({ page }) => {
  await fixture(page)
  await openPlayingIntro(page)
  const trace = await page.evaluate(() => window.__music)
  const audioAttempt = trace.calls.find(call => call.tag === 'AUDIO')
  const videoAttempt = trace.calls.find(call => call.tag === 'VIDEO')
  expect(trace.clicks).toBe(1)
  expect(audioAttempt.playClick).toBe(true)
  expect(videoAttempt.playClick).toBe(true)
  expect(audioAttempt.activation).toBe(true)
  expect(videoAttempt.activation).toBe(true)
  expect(Math.abs(audioAttempt.at - videoAttempt.at)).toBeLessThan(40)
  expect(await video(page).evaluate(element => element.muted)).toBe(true)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
  await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'true')
  expect(await audio(page).evaluate(element => ({ loop: element.loop, src: element.getAttribute('src'), controls: element.controls })))
    .toEqual({ loop: true, src: '/audio/wedding-music.mp3', controls: false })
  await expect.poll(() => audio(page).evaluate(element => element.volume)).toBeCloseTo(.35, 2)
  const samples = await page.evaluate(() => window.__music.volume)
  expect(samples.some(sample => sample.elapsed < 300 && sample.volume > 0 && sample.volume < .34)).toBe(true)
  expect(samples.some(sample => sample.elapsed >= 450 && sample.elapsed <= 750 && Math.abs(sample.volume - .35) < .015)).toBe(true)
})

test('both media play requests occur before the Play event dispatch returns', async ({ page }) => {
  await fixture(page)
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
  const calls = await opening(page).getByRole('button', { name: 'Play', exact: true }).evaluate(button => {
    // Keep the dispatch on one JavaScript stack. An effect, timeout or await
    // continuation cannot add requests before this immediate snapshot.
    button.click()
    return window.__music.calls.map(call => ({ tag: call.tag, playClick: call.playClick }))
  })
  expect(calls).toEqual(expect.arrayContaining([
    { tag: 'AUDIO', playClick: true }, { tag: 'VIDEO', playClick: true },
  ]))
})

test('Play starts audio in its gesture even while the video is still loading', async ({ page }) => {
  await fixture(page)
  let release
  const delayed = new Promise(resolve => { release = resolve })
  await page.route('**/videos/wedding-intro.mp4', async route => { await delayed; await route.continue() })
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
    expect(await page.evaluate(() => window.__music.calls.length)).toBe(0)
    await opening(page).getByRole('button', { name: 'Play', exact: true }).click()
    await expect(audio(page)).toHaveJSProperty('paused', false)
    await expect.poll(() => audio(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
    const trace = await page.evaluate(() => window.__music)
    expect(trace.calls.find(call => call.tag === 'AUDIO').playClick).toBe(true)
    expect(trace.calls.find(call => call.tag === 'VIDEO').playClick).toBe(true)
    const calls = trace.calls.filter(call => call.tag === 'AUDIO').length
    release()
    await expect(opening(page)).toHaveCount(0, { timeout: 10000 })
    await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
    expect(await page.evaluate(() => window.__music.calls.filter(call => call.tag === 'AUDIO').length)).toBe(calls)
  } finally { release() }
})

test('the same soundtrack continues through real video completion, crossfade, hero, all sections and footer', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await fixture(page)
  await openPlayingIntro(page)
  await audio(page).evaluate(element => {
    window.__persistentAudio = element
    window.__continuityStart = { time: element.currentTime, at: performance.now(), pauses: window.__music.pauses.length,
      calls: window.__music.calls.filter(call => call.tag === 'AUDIO').length, loads: window.__music.loads.length }
    window.__musicTimeline = []
    const record = () => {
      window.__musicTimeline.push({ time: element.currentTime, paused: element.paused, same: document.querySelector('audio') === element })
      if (!window.__stopMusicTimeline) requestAnimationFrame(record)
    }
    requestAnimationFrame(record)
  })
  await video(page).evaluate(async element => { element.currentTime = element.duration - .18; await element.play() })
  await expect(intro(page)).toHaveAttribute('data-state', 'holding')
  await expect(intro(page)).toHaveAttribute('data-state', 'fading')
  expect(await audio(page).evaluate(element => element.paused)).toBe(false)
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await expect(page.locator('#home')).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  for (const section of ['.families-section', '#celebrations', '#wedding', '#venue', '#save-the-date', '#closing', '#footer']) {
    await page.locator(section).scrollIntoViewIfNeeded()
    expect(await audio(page).evaluate(element => element.paused)).toBe(false)
  }
  const result = await audio(page).evaluate(element => {
    window.__stopMusicTimeline = true
    return { same: element === window.__persistentAudio, current: element.currentTime, start: window.__continuityStart,
      timeline: window.__musicTimeline, calls: window.__music.calls.filter(call => call.tag === 'AUDIO').length,
      pauses: window.__music.pauses.length, loads: window.__music.loads.length,
      elapsed: (performance.now() - window.__continuityStart.at) / 1000 }
  })
  expect(result.same).toBe(true)
  expect(result.pauses).toBe(result.start.pauses)
  expect(result.calls).toBe(result.start.calls)
  expect(result.loads).toBe(result.start.loads)
  expect(result.current - result.start.time).toBeGreaterThan(result.elapsed - .8)
  expect(result.timeline.every(sample => sample.same && !sample.paused)).toBe(true)
  expect(result.timeline.every((sample, index) => !index || sample.time >= result.timeline[index - 1].time)).toBe(true)
  await expect(audio(page)).toHaveCount(1)
  expect(errors).toEqual([])
})

test('a prior visit mute does not suppress this visit’s explicit Play choice', async ({ page }) => {
  await fixture(page, { preference: false })
  await openPlayingIntro(page)
  expect(await video(page).evaluate(element => element.muted)).toBe(true)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
})

test('manual mute survives later intro taps, scrolling and clicks without automatic unmuting', async ({ page }) => {
  await fixture(page)
  await openPlayingIntro(page)
  await page.getByRole('button', { name: 'Pause background music', exact: true }).click()
  await expect(audio(page)).toHaveJSProperty('paused', true)
  const calls = await page.evaluate(() => window.__music.calls.filter(call => call.tag === 'AUDIO').length)
  const position = await audio(page).evaluate(element => element.currentTime)
  await tapIntro(page)
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await page.locator('#footer').scrollIntoViewIfNeeded()
  await page.locator('.ft-initials').click()
  await expect(page.getByRole('button', { name: 'Play background music', exact: true })).toBeVisible()
  expect(await page.evaluate(() => window.__music.calls.filter(call => call.tag === 'AUDIO').length)).toBe(calls)
  await expect(audio(page)).toHaveJSProperty('paused', true)
  expect(await audio(page).evaluate(element => element.currentTime)).toBeCloseTo(position, 2)
  await expect(page.locator('.music-caption')).toHaveText('Sound off')
})

test('the sound toggle resumes the same track at its previous position', async ({ page }) => {
  await fixture(page)
  await openPlayingIntro(page)
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await page.locator('#footer').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Pause background music', exact: true }).click()
  const pausedAt = await audio(page).evaluate(element => { window.__toggleAudio = element; return element.currentTime })
  expect(pausedAt).toBeGreaterThan(.1)
  await expect(audio(page)).toHaveJSProperty('paused', true)
  await page.getByRole('button', { name: 'Play background music', exact: true }).click()
  await expect(audio(page)).toHaveJSProperty('paused', false)
  await expect.poll(() => audio(page).evaluate(element => element.currentTime)).toBeGreaterThan(pausedAt)
  expect(await audio(page).evaluate(element => element === window.__toggleAudio)).toBe(true)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
})

test('reduced-motion Play still unlocks one continuous soundtrack', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await fixture(page)
  await openPlayingIntro(page)
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await expect(audio(page)).toHaveCount(1)
  await expect(audio(page)).toHaveJSProperty('paused', false)
  await expect.poll(() => audio(page).evaluate(element => element.volume)).toBeCloseTo(.35, 2)
})
