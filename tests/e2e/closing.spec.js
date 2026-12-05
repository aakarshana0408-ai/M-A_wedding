import { test, expect } from '@playwright/test'
import { wedding } from '../../src/config/wedding.js'
import { skipIntro } from './invitation-setup'

const phoneSizes = [[320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932]]
const tamilBlessing = 'இனிய திருமண நல்வாழ்த்துக்கள்'
const message = 'Your presence and blessings will make our special day even more memorable. We look forward to celebrating with you.'
const compliments = 'With best compliments from friends and relatives.'
const textSelectors = ['.cl-tamil', '.cl-eyebrow', '.cl-main-line', '.cl-memory-line', '.cl-message', '.cl-love', '.cl-groom', '.cl-ampersand', '.cl-bride', '.cl-compliments']
const overlaps = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1

async function openClosing(page) {
  await page.goto('/')
  await skipIntro(page)
  const section = page.locator('#closing.closing-section')
  await expect(section).toHaveCount(1)
  await page.evaluate(() => document.fonts.ready)
  return section
}

async function showClosing(section) {
  await section.evaluate(async (element) => {
    window.scrollTo({ top: scrollY + element.getBoundingClientRect().top, behavior: 'instant' })
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
  for (const image of await section.locator('img').all()) {
    await expect.poll(() => image.evaluate((node) => node.complete && node.naturalWidth > 0)).toBe(true)
    await image.evaluate((node) => node.decode())
  }
}

async function exactLiveText(section) {
  await expect(section.locator('.cl-tamil')).toHaveAttribute('lang', 'ta')
  await expect(section.locator('.cl-tamil')).toHaveText(tamilBlessing)
  await expect(section.locator('.cl-eyebrow')).toHaveText('A DAY TO CHERISH, WITH YOU')
  await expect(section.locator('.cl-main-line')).toHaveText('Come for the celebration.')
  await expect(section.locator('.cl-memory-line')).toHaveText('Stay in our memories.')
  await expect(section.locator('.cl-message')).toHaveText(message)
  await expect(section.locator('.cl-love')).toHaveText('With love,')
  await expect(section.locator('.cl-groom')).toHaveText('Murali krishnan')
  await expect(section.locator('.cl-ampersand')).toHaveText('&')
  await expect(section.locator('.cl-bride')).toHaveText('Archana')
  await expect(section.locator('.cl-compliments')).toHaveText(compliments)
}

for (const [width, height] of phoneSizes) {
  test(`closing preserves its portrait composition without overlap at ${width} by ${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height })
    const section = await openClosing(page)
    await showClosing(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'complete')
    await exactLiveText(section)
    const layout = await section.evaluate((element, selectors) => {
      const canvas = element.querySelector('.cl-canvas')
      const metricsContext = document.createElement('canvas').getContext('2d')
      return {
        section: element.getBoundingClientRect().toJSON(), canvas: canvas.getBoundingClientRect().toJSON(),
        pageWidth: document.documentElement.scrollWidth,
        previousBottom: element.previousElementSibling.getBoundingClientRect().bottom,
        previousClass: element.previousElementSibling.className,
        text: selectors.map((selector) => {
          const node = element.querySelector(selector)
          const range = document.createRange()
          range.selectNodeContents(node)
          const style = getComputedStyle(node)
          metricsContext.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
          const metrics = metricsContext.measureText(node.textContent)
          const lines = [...range.getClientRects()].map((rect) => rect.toJSON())
          // Cormorant's font box is taller than its tight display line-height.
          // Use actual glyph ascent/descent for text-to-text vertical clearance;
          // retain the larger DOM rectangles for the lamp collision check.
          const ink = lines.filter((rect) => rect.width > 0).map((rect) => ({
            top: rect.top + metrics.fontBoundingBoxAscent - metrics.actualBoundingBoxAscent,
            bottom: rect.top + metrics.fontBoundingBoxAscent + metrics.actualBoundingBoxDescent,
          }))
          return { selector, lines, ink, size: parseFloat(style.fontSize), family: style.fontFamily, color: style.color, italic: style.fontStyle }
        }),
        lamps: [...element.querySelectorAll('.cl-lamp-left, .cl-lamp-right')].map((node) => node.getBoundingClientRect().toJSON()),
        art: [...element.querySelectorAll('img')].map((image) => ({ rect: image.getBoundingClientRect().toJSON(), width: image.naturalWidth, height: image.naturalHeight, fit: getComputedStyle(image).objectFit })),
      }
    }, textSelectors)
    expect(layout.pageWidth, 'there must be no horizontal page overflow').toBe(width)
    expect(layout.section.width).toBeCloseTo(width, 0)
    expect(layout.canvas.width).toBeCloseTo(width, 0)
    expect(layout.canvas.height / layout.canvas.width, 'keep the approved portrait proportions').toBeGreaterThanOrEqual(1.45)
    expect(layout.canvas.height / layout.canvas.width, 'avoid unnecessary vertical expansion').toBeLessThanOrEqual(1.95)
    expect(layout.section.height).toBeCloseTo(layout.canvas.height, 0)
    expect(layout.previousClass).toContain('save-date-section')
    expect(layout.previousBottom).toBeCloseTo(layout.section.top, 0)
    expect(layout.lamps).toHaveLength(2)
    let previousTextBottom = layout.canvas.top
    for (const text of layout.text) {
      const visibleLines = text.lines.filter((rect) => rect.width > 0 && rect.height > 0)
      expect(visibleLines.length, `${text.selector} must be live measurable text`).toBeGreaterThan(0)
      expect(Math.min(...text.ink.map((line) => line.top)), `${text.selector} glyphs must follow the preceding text`).toBeGreaterThanOrEqual(previousTextBottom - 1)
      for (const line of visibleLines) {
        expect(line.left, `${text.selector}: left edge`).toBeGreaterThanOrEqual(layout.canvas.left - 1)
        expect(line.right, `${text.selector}: right edge`).toBeLessThanOrEqual(layout.canvas.right + 1)
        expect(line.bottom, `${text.selector}: lower edge`).toBeLessThanOrEqual(layout.canvas.bottom + 1)
        for (const lamp of layout.lamps) expect(overlaps(line, lamp), `${text.selector} overlaps a brass lamp`).toBe(false)
      }
      previousTextBottom = Math.max(...text.ink.map((line) => line.bottom))
      if (text.selector === '.cl-tamil') expect(text.family).toContain('Noto Serif Tamil')
      if (text.selector === '.cl-memory-line') expect(text.italic).toBe('italic')
      if (['.cl-groom', '.cl-bride'].includes(text.selector)) expect(text.size).toBeGreaterThanOrEqual(20)
      if (['.cl-message', '.cl-compliments'].includes(text.selector)) expect(text.size).toBeGreaterThanOrEqual(12)
    }
    for (const art of layout.art) {
      const sourceRatio = art.width / art.height
      const renderedRatio = art.rect.width / art.rect.height
      if (Math.abs(sourceRatio - renderedRatio) > .02) expect(['cover', 'contain', 'scale-down']).toContain(art.fit)
    }
    await section.screenshot({ path: info.outputPath(`closing-${width}x${height}.png`) })
    if (width === 390) {
      await page.setViewportSize({ width, height: 640 })
      await showClosing(section)
      expect((await section.boundingBox()).height, 'closing must follow its content, not the viewport height').toBeCloseTo(layout.section.height, 0)
    }
  })
}

test('the replacement is the only closing section and keeps all text live in its final position', async ({ page }) => {
  const section = await openClosing(page)
  await showClosing(section)
  await exactLiveText(section)
  await expect(page.locator('main > section')).toHaveCount(7)
  expect(await page.locator('main > section').last().getAttribute('id')).toBe('closing')
  await expect(page.locator('.closing-section')).toHaveCount(1)
  await expect(page.locator('footer.site-footer')).toHaveCount(1)
  await expect(section.locator('.closing-inner, .closing-lotus, .closing-lamp, .closing-thoranam, .kolam-border, .petal, .falling-petals')).toHaveCount(0)
  await expect(section.locator('canvas, video')).toHaveCount(0)
  await expect(section.locator('.cl-thoranam')).toHaveCount(1)
  await expect(section.locator('.cl-rings')).toHaveCount(1)
  await expect(section.locator('.cl-botanical')).toHaveCount(1)
  const textOnly = (await section.innerText()).replace(/\s+/g, ' ').trim()
  expect(textOnly).toBe(`${tamilBlessing} A DAY TO CHERISH, WITH YOU Come for the celebration. Stay in our memories. ${message} With love, Murali krishnan & Archana ${compliments}`)
})

test('desktop keeps the portrait stationery centered and music controls available', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const section = await openClosing(page)
  await showClosing(section)
  const canvas = await section.locator('.cl-canvas').boundingBox()
  expect(canvas.width).toBeLessThanOrEqual(800)
  expect(canvas.x + canvas.width / 2).toBeCloseTo(720, 0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440)
  const music = page.locator('.music-control')
  await expect(music).toHaveCount(1)
  await expect(music).toBeVisible()
  const button = music.getByRole('button')
  await expect(button).toBeVisible()
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  await expect(music).toHaveCSS('position', 'fixed')
  if (!wedding.music.enabled) {
    await expect(button).toHaveAccessibleName('Background music is not available')
    await expect(button).toBeDisabled()
  }
  expect(errors).toEqual([])
})

test('the entrance is scroll triggered, finishes once, and leaves the closing artwork still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const section = await openClosing(page)
  await expect(section).toHaveAttribute('data-reveal-state', 'waiting')
  const before = await section.boundingBox()
  await showClosing(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'revealing')
  await expect(section).toHaveAttribute('data-reveal-state', 'complete', { timeout: 4000 })
  const after = await section.boundingBox()
  expect(after.width).toBeCloseTo(before.width, 0)
  expect(after.height).toBeCloseTo(before.height, 0)
  for (const item of await section.locator('[data-cl-reveal]').all()) {
    await expect(item).toHaveCSS('opacity', '1')
    await expect(item).toHaveCSS('transform', 'none')
  }
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await showClosing(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
})

test('reduced motion shows the complete closing with no running decorations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const section = await openClosing(page)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
  await showClosing(section)
  for (const selector of textSelectors) {
    await expect(section.locator(selector)).toBeVisible()
    await expect(section.locator(selector)).toHaveCSS('opacity', '1')
  }
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
})
