import { test, expect } from '@playwright/test'
import { writeFileSync } from 'node:fs'

test.use({ reducedMotion: 'no-preference' })
const intro = page => page.locator('#wedding-intro')
const opening = page => page.locator('#wedding-opening-screen')
const video = page => page.locator('video[src="/videos/wedding-intro.mp4"]')
const hero = page => page.locator('#home')

async function openPaused(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
  await expect.poll(() => video(page).evaluate(element => element.readyState)).toBeGreaterThanOrEqual(2)
  await opening(page).getByRole('button', { name: 'Play', exact: true }).click()
  await expect(opening(page)).toHaveCount(0, { timeout: 10000 })
  await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
  expect(await video(page).evaluate(element => element.paused)).toBe(false)
  await video(page).evaluate(element => element.pause())
  await expect(hero(page)).toHaveAttribute('data-prepared', 'true')
}

async function finishVideo(page) {
  await video(page).evaluate(async element => {
    // A genuine ended event also verifies the supplied MP4's decoder surface.
    element.currentTime = element.duration - .18
    await element.play()
  })
}

test('Play starts the supplied muted inline portrait video while first-page text stays gated', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await openPaused(page)
  const media = await video(page).evaluate(element => ({
    width: element.videoWidth, height: element.videoHeight, duration: element.duration,
    controls: element.controls, loop: element.loop, inline: element.playsInline,
    muted: element.muted, autoplay: element.autoplay, fit: getComputedStyle(element).objectFit,
  }))
  expect(media.width).toBe(720)
  expect(media.height).toBe(1280)
  expect(media.duration).toBeGreaterThan(10)
  expect(media.duration).toBeLessThan(10.1)
  expect(media).toMatchObject({ controls: false, loop: false, inline: true, muted: true, autoplay: false })
  expect(['cover', 'contain']).toContain(media.fit)
  await expect(hero(page)).toHaveAttribute('data-phase', 'waiting')
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'false')
  for (const selector of ['.oh-monogram-ink', '.oh-wedding-heading', '.oh-groom', '.oh-ampersand', '.oh-bride', '.oh-date']) {
    await expect(page.locator(selector)).toHaveCSS('visibility', 'hidden')
  }
  // Incoming artwork is painted behind the opaque film, avoiding a white flash.
  for (const selector of ['.oh-paper', '.oh-ornamental-frame', '.oh-floral-left', '.oh-background-hands', '.oh-background-elements', '.oh-couple-layer']) {
    await expect(page.locator(selector)).toHaveCSS('visibility', 'visible')
    await expect(page.locator(selector)).toHaveCSS('opacity', '1')
  }
  expect(await hero(page).evaluate(element => element.getAnimations({ subtree: true }).length)).toBe(0)
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden')
  expect(errors).toEqual([])
})

test('real completion holds the final frame 300ms, dissolves smoothly, then starts the existing hero reveal', async ({ page }) => {
  await openPaused(page)
  const before = await hero(page).boundingBox()
  await page.evaluate(() => {
    const overlay = document.querySelector('#wedding-intro'), media = overlay.querySelector('video')
    window.__introTrace = { samples: [] }
    media.dataset.originalElement = 'true'
    media.addEventListener('ended', () => { window.__introTrace.ended = performance.now() }, { once: true })
    const changes = new MutationObserver(() => {
      if (overlay.dataset.state !== 'fading' || window.__introTrace.fading) return
      window.__introTrace.fading = performance.now()
      const sample = () => {
        if (!overlay.isConnected) return
        window.__introTrace.samples.push({
          at: performance.now(), opacity: Number(getComputedStyle(overlay).opacity),
          reveal: document.querySelector('#home').dataset.revealEnabled,
          artwork: Number(getComputedStyle(document.querySelector('.oh-paper')).opacity),
        })
        requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    changes.observe(overlay, { attributes: true, attributeFilter: ['data-state'] })
    const removal = new MutationObserver(() => {
      if (!overlay.isConnected) {
        window.__introTrace.removed = performance.now()
        removal.disconnect()
      }
    })
    removal.observe(document.body, { childList: true, subtree: true })
  })
  await finishVideo(page)
  await expect(intro(page)).toHaveAttribute('data-state', 'holding')
  await expect(intro(page)).toHaveCSS('opacity', '1')
  await expect(hero(page)).toHaveAttribute('data-phase', 'waiting')
  const frame = intro(page).locator('.wedding-intro-held-frame')
  await expect(frame).toHaveAttribute('data-frame-held', 'true')
  expect(await frame.evaluate(element => ({ width: element.width, height: element.height }))).toEqual({ width: 720, height: 1280 })
  await expect(intro(page)).toHaveAttribute('data-state', 'fading')
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'false')
  await expect(video(page)).toHaveAttribute('data-original-element', 'true')
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true')
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
  const trace = await page.evaluate(() => window.__introTrace)
  expect(trace.fading - trace.ended).toBeGreaterThanOrEqual(280)
  expect(trace.fading - trace.ended).toBeLessThan(700)
  expect(trace.removed - trace.fading).toBeGreaterThanOrEqual(950)
  expect(trace.removed - trace.fading).toBeLessThan(1500)
  expect(trace.samples.length).toBeGreaterThan(8)
  expect(trace.samples.every(sample => sample.reveal === 'false' && sample.artwork === 1)).toBe(true)
  expect(trace.samples.some(sample => sample.opacity > .25 && sample.opacity < .75)).toBe(true)
  expect(trace.samples.every((sample, index) => !index || sample.opacity <= trace.samples[index - 1].opacity + .01)).toBe(true)
  const after = await hero(page).boundingBox()
  for (const key of ['x', 'y', 'width', 'height']) expect(after[key]).toBeCloseTo(before[key], 1)
  writeFileSync(`artifacts/play-intro-transition-${test.info().project.name}.json`, JSON.stringify({
    holdMilliseconds: trace.fading - trace.ended,
    crossfadeMilliseconds: trace.removed - trace.fading,
    samples: trace.samples, heroBefore: before, heroAfter: after,
  }, null, 2))
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  await expect(page.locator('main > section')).toHaveCount(7)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth))
})

test('Skip intro opens the prepared invitation once without navigating or duplicating it', async ({ page }) => {
  await openPaused(page)
  const url = page.url()
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'false')
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  expect(page.url()).toBe(url)
  await expect(page.locator('video')).toHaveCount(0)
  await expect(page.locator('main > section')).toHaveCount(7)
})

test('a delayed first-page monogram keeps the invitation gated until it is prepared', async ({ page }) => {
  let release
  const blocked = new Promise(resolve => { release = resolve })
  await page.route('**/images/monogram.png', async route => { await blocked; await route.continue() })
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
    await expect(hero(page)).toHaveAttribute('data-prepared', 'false')
    await opening(page).getByRole('button', { name: 'Play', exact: true }).click()
    await expect(opening(page)).toHaveCount(0, { timeout: 10000 })
    await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
    await expect(hero(page)).toHaveAttribute('data-phase', 'waiting')
    release()
    await expect(hero(page)).toHaveAttribute('data-prepared', 'true')
    await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
    await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true')
  } finally { release() }
})

test('failed video loading waits for Play, then opens the invitation and restores scrolling', async ({ page }) => {
  await page.route('**/videos/wedding-intro.mp4', route => route.abort('failed'))
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'false')
  await opening(page).getByRole('button', { name: 'Play', exact: true }).click()
  await expect(opening(page)).toHaveCount(0, { timeout: 10000 })
  await expect(intro(page)).toHaveCount(0, { timeout: 4000 })
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true')
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
})

test('a failed explicit video play falls back gracefully without requiring another tap', async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      if (this.tagName === 'VIDEO') return Promise.reject(new DOMException('Video unavailable', 'NotAllowedError'))
      return play.call(this)
    }
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await opening(page).getByRole('button', { name: 'Play', exact: true }).click()
  await expect(opening(page)).toHaveCount(0, { timeout: 10000 })
  await expect(intro(page)).toHaveCount(0, { timeout: 4000 })
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true')
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
})

test('reduced motion retains explicit Play opt-in, removes decorative fades, and supports skipping', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play
    window.__videoPlayCalls = 0
    HTMLMediaElement.prototype.play = function () {
      if (this.tagName === 'VIDEO') window.__videoPlayCalls++
      return play.call(this)
    }
  })
  await page.goto('/')
  await expect(opening(page)).toHaveAttribute('data-state', 'waiting')
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'false')
  expect(await page.evaluate(() => window.__videoPlayCalls)).toBe(0)
  await opening(page).getByRole('button', { name: 'Play', exact: true }).click()
  await expect(opening(page)).toHaveCount(0, { timeout: 3000 })
  await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete')
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
})
