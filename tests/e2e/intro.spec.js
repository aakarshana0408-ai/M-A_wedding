import { test, expect } from '@playwright/test'
import { writeFileSync } from 'node:fs'

test.use({ reducedMotion: 'no-preference' })

const intro = (page) => page.locator('#wedding-intro')
const video = (page) => page.locator('video[src="/videos/wedding-intro.mp4"]')
const hero = (page) => page.locator('#home')

async function openPaused(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(video(page)).toHaveCount(1)
  await expect.poll(() => video(page).evaluate((element) => element.readyState)).toBeGreaterThanOrEqual(2)
  await expect.poll(() => video(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  expect(await video(page).evaluate((element) => element.paused)).toBe(false)
  await video(page).evaluate((element) => element.pause())
  await expect(hero(page)).toHaveAttribute('data-prepared', 'true')
}

async function finishVideo(page) {
  await video(page).evaluate(async (element) => {
    // Seek the actual supplied media close to its end, then let the browser
    // deliver a genuine ended event. A synthetic event would miss decoding bugs.
    element.currentTime = element.duration - .18
    await element.play()
  })
}

test('the supplied portrait MP4 decodes inline, prepares the first page, and keeps its reveal gated', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await openPaused(page)
  const media = await video(page).evaluate((element) => ({
    width: element.videoWidth, height: element.videoHeight, duration: element.duration,
    controls: element.controls, loop: element.loop, inline: element.playsInline,
    muted: element.muted, autoplay: element.autoplay, fit: getComputedStyle(element).objectFit,
  }))
  expect(media.width).toBe(720)
  expect(media.height).toBe(1280)
  expect(media.duration).toBeGreaterThan(10)
  expect(media.duration).toBeLessThan(10.1)
  expect(media).toMatchObject({ controls: false, loop: false, inline: true, muted: true, autoplay: true })
  expect(['cover', 'contain']).toContain(media.fit)
  await expect(hero(page)).toHaveAttribute('data-phase', 'waiting')
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'false')
  for (const selector of ['.oh-monogram-ink', '.oh-wedding-heading', '.oh-groom', '.oh-ampersand', '.oh-bride', '.oh-date']) {
    await expect(page.locator(selector)).toHaveCSS('visibility', 'hidden')
  }
  // The incoming artwork is already painted under the opaque video. It must
  // not fade up from an empty sheet while the outgoing scene fades away.
  for (const selector of ['.oh-paper', '.oh-ornamental-frame', '.oh-floral-left', '.oh-background-hands', '.oh-background-elements', '.oh-couple-layer']) {
    await expect(page.locator(selector)).toHaveCSS('visibility', 'visible')
    await expect(page.locator(selector)).toHaveCSS('opacity', '1')
  }
  expect(await hero(page).evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0)
  const prepared = await hero(page).evaluate((element) => ({
    images: [...element.querySelectorAll('img[data-hero-critical]')].every((image) => image.complete && image.naturalWidth > 0),
    serif: document.fonts.check('500 1em "Cormorant Garamond"'),
    preloadFonts: document.querySelectorAll('link[rel="preload"][as="font"]').length,
    preloadImages: document.querySelectorAll('link[rel="preload"][as="image"]').length,
  }))
  expect(prepared.images).toBe(true)
  expect(prepared.serif).toBe(true)
  expect(prepared.preloadFonts).toBeGreaterThanOrEqual(4)
  expect(prepared.preloadImages).toBeGreaterThanOrEqual(4)
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden')
  expect(errors).toEqual([])
})

test('a genuine media ended event holds its last frame then crossfades into the unchanged first-page geometry', async ({ page }) => {
  await openPaused(page)
  const before = await hero(page).boundingBox()
  await page.evaluate(() => {
    const overlay = document.querySelector('#wedding-intro'), media = overlay.querySelector('video')
    window.__introTrace = { stateChanges: [] }
    media.dataset.originalElement = 'true'
    media.addEventListener('ended', () => { window.__introTrace.ended = performance.now() }, { once: true })
    const observer = new MutationObserver(() => {
      window.__introTrace.stateChanges.push({ state: overlay.dataset.state, at: performance.now() })
      if (overlay.dataset.state === 'fading') {
        window.__introTrace.fading = performance.now()
        const midpoint = () => {
          if (performance.now() - window.__introTrace.fading < 750) {
            requestAnimationFrame(midpoint)
            return
          }
          window.__introTrace.midpoint = {
            opacity: Number(getComputedStyle(overlay).opacity),
            elapsed: performance.now() - window.__introTrace.fading,
            artwork: [...document.querySelectorAll('.oh-paper, .oh-ornamental-frame, .oh-floral, .oh-background-hands, .oh-background-elements, .oh-couple-layer')].map((element) => Number(getComputedStyle(element).opacity)),
          }
        }
        requestAnimationFrame(midpoint)
      }
    })
    observer.observe(overlay, { attributes: true, attributeFilter: ['data-state'] })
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
  const heldFrame = intro(page).locator('.wedding-intro-held-frame')
  await expect(heldFrame).toHaveAttribute('data-frame-held', 'true')
  expect(await heldFrame.evaluate((element) => ({ width: element.width, height: element.height }))).toEqual({ width: 720, height: 1280 })
  await expect.poll(() => video(page).evaluate((element) => element.ended)).toBe(true)
  await expect(intro(page)).toHaveAttribute('data-state', 'fading')
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true')
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
  await expect.poll(() => intro(page).evaluate((element) => Number(getComputedStyle(element).opacity))).toBeLessThan(.99)
  await expect(video(page)).toHaveAttribute('data-original-element', 'true')
  const during = await intro(page).evaluate((element) => ({
    opacity: Number(getComputedStyle(element).opacity),
    current: element.querySelector('video').currentTime,
    duration: element.querySelector('video').duration,
    trace: window.__introTrace,
  }))
  expect(during.opacity).toBeGreaterThan(0)
  expect(during.current).toBeCloseTo(during.duration, 1)
  expect(during.trace.fading - during.trace.ended).toBeGreaterThanOrEqual(280)
  expect(during.trace.fading - during.trace.ended).toBeLessThan(650)
  await expect.poll(() => page.evaluate(() => Boolean(window.__introTrace.midpoint))).toBe(true)
  const midpoint = await page.evaluate(() => window.__introTrace.midpoint)
  // RAF can be delayed on a busy mobile device. Check the measured point on
  // the balanced dissolve curve instead of assuming it ran at exactly 750ms.
  const progress = Math.min(1, midpoint.elapsed / 1500)
  const point = (t, first, second) => 3 * (1 - t) ** 2 * t * first + 3 * (1 - t) * t ** 2 * second + t ** 3
  let low = 0, high = 1
  for (let index = 0; index < 24; index++) {
    const time = (low + high) / 2
    if (point(time, .45, .55) < progress) low = time
    else high = time
  }
  const balancedOpacity = 1 - point((low + high) / 2, 0, 1)
  expect(Math.abs(midpoint.opacity - balancedOpacity)).toBeLessThan(.08)
  expect(midpoint.artwork.every((opacity) => opacity === 1)).toBe(true)
  await expect(intro(page)).toHaveCount(0, { timeout: 2500 })
  expect(await page.evaluate(() => performance.now() - window.__introTrace.fading)).toBeGreaterThanOrEqual(1450)
  const after = await hero(page).boundingBox()
  for (const key of ['x', 'y', 'width', 'height']) expect(after[key]).toBeCloseTo(before[key], 1)
  const trace = await page.evaluate(() => window.__introTrace)
  writeFileSync(`artifacts/intro-transition-${test.info().project.name}.json`, JSON.stringify({
    holdMilliseconds: trace.fading - trace.ended,
    crossfadeMilliseconds: trace.removed - trace.fading,
    midpoint: trace.midpoint,
    heroBefore: before, heroAfter: after,
  }, null, 2))
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  await expect(page.locator('main > section')).toHaveCount(7)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth))
})

test('Skip intro opens the prepared invitation once without navigating or duplicating the introduction', async ({ page }) => {
  await openPaused(page)
  const originalURL = page.url()
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true')
  await expect(intro(page)).toHaveCount(0, { timeout: 2500 })
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  expect(page.url()).toBe(originalURL)
  await expect(page.locator('video')).toHaveCount(0)
  await expect(page.locator('main > section')).toHaveCount(7)
})

test('a delayed critical first-page asset keeps the invitation gated until it is prepared', async ({ page }) => {
  let releaseImage
  const gate = new Promise((resolve) => { releaseImage = resolve })
  await page.route('**/images/monogram.png', async (route) => {
    await gate
    await route.continue()
  })
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(video(page)).toHaveCount(1)
    await expect.poll(() => video(page).evaluate((element) => element.readyState)).toBeGreaterThanOrEqual(2)
    await video(page).evaluate((element) => element.pause())
    await expect(hero(page)).toHaveAttribute('data-prepared', 'false')
    await expect(hero(page)).toHaveAttribute('data-phase', 'waiting')
    await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
    await expect(hero(page)).toHaveAttribute('data-phase', 'waiting')
    releaseImage()
    await expect(hero(page)).toHaveAttribute('data-prepared', 'true')
    await expect(hero(page)).toHaveAttribute('data-phase', 'playing')
    await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  } finally {
    releaseImage()
  }
})

test('video loading failure opens the invitation and restores scrolling', async ({ page }) => {
  await page.route('**/videos/wedding-intro.mp4', (route) => route.abort('failed'))
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true', { timeout: 8000 })
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
})

test('an autoplay rejection fails open rather than trapping guests behind the overlay', async ({ page }) => {
  await page.addInitScript(() => {
    const originalPlay = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      if (this.tagName === 'VIDEO') return Promise.reject(new DOMException('Autoplay blocked by browser', 'NotAllowedError'))
      return originalPlay.call(this)
    }
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(hero(page)).toHaveAttribute('data-reveal-enabled', 'true', { timeout: 8000 })
  await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
})

test('reduced motion opens the still invitation immediately and never starts intro video playback', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const originalPlay = HTMLMediaElement.prototype.play
    window.__videoPlayCalls = 0
    HTMLMediaElement.prototype.play = function () {
      if (this.tagName === 'VIDEO') window.__videoPlayCalls++
      return originalPlay.call(this)
    }
  })
  await page.goto('/')
  await expect(intro(page)).toHaveCount(0)
  await expect(hero(page)).toHaveAttribute('data-phase', 'complete')
  expect(await page.evaluate(() => window.__videoPlayCalls)).toBe(0)
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
})

// Persistent soundtrack behavior is covered by music.spec.js.
// The video stays muted; background audio continues across this dissolve.

for (const [width, height] of [[320, 568], [390, 844], [430, 932], [1440, 1000]]) {
  test(`the introduction fills ${width} by ${height} without distortion, borders, or overflow`, async ({ page }, info) => {
    test.skip(info.project.name !== (width === 1440 ? 'desktop' : 'mobile'))
    await page.setViewportSize({ width, height })
    await openPaused(page)
    const firstPageBefore = await hero(page).boundingBox()
    const layout = await intro(page).evaluate((element) => {
      const media = element.querySelector('video'), bounds = element.getBoundingClientRect(), rect = media.getBoundingClientRect(), style = getComputedStyle(media)
      return {
        bounds: bounds.toJSON(), video: rect.toJSON(), fit: style.objectFit,
        border: [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth],
        scrollWidth: document.documentElement.scrollWidth,
      }
    })
    expect(layout.bounds.height).toBeCloseTo(height, 0)
    expect(layout.bounds.width).toBeCloseTo(width, 0)
    expect(layout.scrollWidth).toBe(width)
    expect(layout.border).toEqual(['0px', '0px', '0px', '0px'])
    expect(['cover', 'contain']).toContain(layout.fit)
    if (width < 600) {
      expect(layout.video.left).toBeLessThanOrEqual(1)
      expect(layout.video.right).toBeGreaterThanOrEqual(width - 1)
      expect(layout.video.top).toBeLessThanOrEqual(1)
      expect(layout.video.bottom).toBeGreaterThanOrEqual(height - 1)
    } else {
      expect(layout.video.width / layout.video.height).toBeCloseTo(9 / 16, 2)
      expect((layout.video.left + layout.video.right) / 2).toBeCloseTo(width / 2, 0)
    }
    await page.screenshot({ path: `artifacts/intro-active-${width}.png` })
    await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
    await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
    await expect(hero(page)).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
    const firstPageAfter = await hero(page).boundingBox()
    for (const key of ['x', 'y', 'width', 'height']) expect(firstPageAfter[key]).toBeCloseTo(firstPageBefore[key], 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.screenshot({ path: `artifacts/intro-hero-${width}.png` })
  })
}
