import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { skipIntro } from './invitation-setup'

// This network fixture exercises playback mechanics only. It never enters the
// website's assets; wedding.spec.js separately verifies the actual supplied PNG.
const fixture = await readFile(new URL('../../public/images/hero/jasmine-corner.webp', import.meta.url))
const source = '**/images/monogram.png'
const provideImage = (route) => route.fulfill({ status: 200, contentType: 'image/webp', body: fixture })

test('image fixture: one parent waits for decoding without changing the artwork region', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  let release
  const gate = new Promise((resolve) => { release = resolve })
  const requests = []
  page.on('request', (request) => requests.push(new URL(request.url()).pathname))
  await page.route(source, async (route) => { await gate; await provideImage(route) })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const hero = page.locator('.oh-hero')
  await expect(hero).toHaveAttribute('data-phase', 'waiting')
  await page.evaluate(() => document.fonts.ready)
  const before = await page.locator('.oh-monogram').boundingBox()
  await expect(page.locator('head link[rel="preload"][as="image"][href="/images/monogram.png"]')).toHaveCount(1)
  await expect(page.locator('.oh-monogram-ink')).toHaveCSS('visibility', 'hidden')
  await skipIntro(page, { waitForCrossfade: false })
  release()
  await expect(hero).toHaveAttribute('data-phase', 'playing')
  await expect(hero).toHaveAttribute('data-phase', 'complete', { timeout: 6000 })
  const after = await page.locator('.oh-monogram').boundingBox()
  for (const dimension of ['x', 'y', 'width', 'height']) expect(Math.abs(before[dimension] - after[dimension])).toBeLessThan(.1)
  expect(requests).not.toContain('/images/monogram-intertwined.png')
  expect(requests.some((path) => path.includes('monogram-frame'))).toBe(false)
  await expect(page.locator('.oh-monogram img')).toHaveCount(1)
})

test('image fixture: continuous feathered reveal becomes an untouched still with no remaining animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.route(source, provideImage)
  await page.goto('/')
  await skipIntro(page)
  const hero = page.locator('.oh-hero'), ink = page.locator('.oh-monogram-ink')
  await expect(hero).toHaveAttribute('data-phase', 'playing')
  await expect(ink).toHaveCSS('mask-image', /radial-gradient/)
  await expect(ink).toHaveCSS('clip-path', 'none')
  await expect(page.locator('.oh-monogram-region, .oh-monogram-painting, .oh-monogram svg')).toHaveCount(0)
  await expect(page.locator('.oh-monogram-light')).toHaveCSS('mask-image', /\/images\/monogram\.png/)
  await expect.poll(() => ink.evaluate((element) => Number(getComputedStyle(element).opacity))).toBeGreaterThan(.1)
  await expect(hero).toHaveAttribute('data-phase', 'complete', { timeout: 6000 })
  for (const property of ['mask-image', 'filter', 'transform']) await expect(ink).toHaveCSS(property, 'none')
  await expect(ink).toHaveCSS('opacity', '1')
  await expect(page.locator('.oh-monogram-light')).toHaveCSS('display', 'none')
  expect(await page.locator('.oh-monogram').evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0)
  await page.locator('#venue').scrollIntoViewIfNeeded()
  await page.locator('.oh-monogram').scrollIntoViewIfNeeded()
  await expect(hero).toHaveAttribute('data-phase', 'complete')
})

test('image fixture: reduced motion finishes the entire timeline permanently', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.route(source, provideImage)
  await page.goto('/')
  await skipIntro(page)
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-phase', 'playing')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-phase', 'complete')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-phase', 'complete')
  for (const selector of ['.oh-monogram-ink', '.oh-groom', '.oh-bride', '.oh-date', '.oh-location', '.oh-couple-layer', '.oh-swipe']) await expect(page.locator(selector)).toHaveCSS('opacity', '1')
})

test('image fixture: canceled browser animations fail open immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.route(source, provideImage)
  await page.goto('/')
  await skipIntro(page)
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-phase', 'playing')
  await page.evaluate(() => new Promise(requestAnimationFrame))
  await page.locator('.oh-hero').evaluate((element) => element.getAnimations({ subtree: true }).forEach((animation) => animation.cancel()))
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-phase', 'complete', { timeout: 1500 })
  for (const selector of ['.oh-monogram-ink', '.oh-groom', '.oh-bride', '.oh-couple-layer']) await expect(page.locator(selector)).toHaveCSS('opacity', '1')
})
