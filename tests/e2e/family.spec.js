import { test, expect } from '@playwright/test'
import { skipIntro } from './invitation-setup'

const phoneSizes = [[360, 640], [375, 667], [390, 844], [393, 852], [412, 915], [430, 932]]
const invitation = 'With the blessings of our parents, we warmly invite you to celebrate our wedding.'

async function openFamily(page) {
  await page.goto('/')
  await skipIntro(page)
  const section = page.locator('.families-section.family-stationery')
  await expect(section).toBeAttached()
  await page.evaluate(() => document.fonts.ready)
  return section
}

async function showFamily(section) {
  await section.evaluate((element) => window.scrollTo({ top: scrollY + element.getBoundingClientRect().top, behavior: 'instant' }))
}

async function artworkLoaded(section) {
  for (const image of await section.locator('.fa-art img, img.fa-art, .fa-landscape img, img.fa-landscape').all()) {
    await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBe(true)
  }
}

for (const [width, height] of phoneSizes) {
  test(`family stationery remains readable and compact at ${width} by ${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height })
    const section = await openFamily(page)
    await showFamily(section)
    await artworkLoaded(section)
    await expect(section).toHaveAttribute('data-reveal', 'complete')
    await expect(section.locator('.fa-eyebrow')).toHaveText('A UNION OF HEARTS & FAMILIES')
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(/Together with\s*our\s*Families/)
    await expect(section.locator('.fa-invitation')).toHaveText(invitation)
    await expect(section.locator('.fa-family-label')).toHaveText(["GROOM'S FAMILY", "BRIDE'S FAMILY"])
    await expect(section.locator('.fa-name')).toHaveText(['V. Gnanavel', 'S. Usharani', 'T. Jaysankar', 'J. Jaya'])
    await expect(section.locator('.fa-address')).toHaveText(['Salem', 'Coimbatore'])
    await expect(section.locator('.fa-closing')).toHaveText('Your presence is our happiness.')
    await expect(section.locator('.fa-family')).toHaveCount(2)

    const layout = await section.evaluate((element) => {
      const rect = element.getBoundingClientRect()
      const textBounds = (node) => {
        const range = document.createRange()
        range.selectNodeContents(node)
        return range.getBoundingClientRect().toJSON()
      }
      const selectors = ['.fa-eyebrow', '.fa-heading', '.fa-invitation', '.fa-family', '.fa-closing']
      return {
        section: rect.toJSON(), canvas: element.querySelector('.fa-canvas').getBoundingClientRect().toJSON(),
        pageWidth: document.documentElement.scrollWidth,
        nextTop: element.nextElementSibling.getBoundingClientRect().top,
        heroBottom: document.querySelector('.oh-hero').getBoundingClientRect().bottom,
        items: selectors.flatMap((selector) => [...element.querySelectorAll(selector)].map((node) => ({ selector, rect: node.getBoundingClientRect().toJSON() }))),
        text: [...element.querySelectorAll('.fa-eyebrow, .fa-heading, .fa-invitation, .fa-family-label, .fa-name, .fa-ampersand, .fa-address, .fa-closing')].map((node) => ({
          text: node.textContent,
          rect: textBounds(node),
          size: parseFloat(getComputedStyle(node).fontSize),
          font: getComputedStyle(node).fontFamily,
        })),
        nameSizes: [...element.querySelectorAll('.fa-name')].map((node) => parseFloat(getComputedStyle(node).fontSize)),
      }
    })
    expect(layout.pageWidth).toBe(width)
    expect(layout.section.width).toBeCloseTo(width, 0)
    expect(layout.section.height).toBeGreaterThan(600)
    expect(layout.section.height).toBeLessThanOrEqual(800)
    if (width === 390) {
      expect(layout.section.height).toBeGreaterThanOrEqual(650)
      expect(layout.section.height).toBeLessThanOrEqual(750)
    }
    expect(layout.nextTop, 'celebrations must follow without artwork overlap').toBeCloseTo(layout.section.bottom, 0)
    expect(layout.heroBottom, 'family section must immediately follow the unchanged hero').toBeCloseTo(layout.section.top, 0)
    let previousBottom = layout.section.top
    for (const item of layout.items) {
      expect(item.rect.top, `${item.selector} overlaps preceding content`).toBeGreaterThanOrEqual(previousBottom - 1)
      expect(item.rect.left).toBeGreaterThanOrEqual(layout.canvas.left)
      expect(item.rect.right).toBeLessThanOrEqual(layout.canvas.right)
      expect(item.rect.bottom).toBeLessThanOrEqual(layout.section.bottom)
      previousBottom = item.rect.bottom
    }
    for (const text of layout.text) {
      expect(text.rect.left, `${text.text} left edge`).toBeGreaterThanOrEqual(layout.canvas.left)
      expect(text.rect.right, `${text.text} right edge`).toBeLessThanOrEqual(layout.canvas.right)
      expect(text.rect.top).toBeGreaterThanOrEqual(layout.section.top)
      expect(text.rect.bottom).toBeLessThanOrEqual(layout.section.bottom)
    }
    expect(new Set(layout.nameSizes).size, 'both families should receive equal typographic importance').toBe(1)
    expect(layout.nameSizes[0]).toBeGreaterThanOrEqual(24)
    for (const text of layout.text.filter((item) => [invitation, 'Your presence is our happiness.'].includes(item.text) || item.text.includes('Salem') || item.text.includes('Coimbatore'))) {
      expect(text.size, `${text.text} should remain readable`).toBeGreaterThanOrEqual(13)
    }
    await section.screenshot({ path: info.outputPath(`family-${width}x${height}.png`) })
  })
}

test('desktop family section preserves a centered portrait invitation and existing section order', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const section = await openFamily(page)
  await showFamily(section)
  await artworkLoaded(section)
  await expect(section).toHaveAttribute('data-reveal', 'complete')
  const layout = await section.evaluate((element) => {
    const canvas = element.querySelector('.fa-canvas').getBoundingClientRect()
    return {
      canvas: canvas.toJSON(),
      order: [...document.querySelectorAll('main > section')].map((node) => [...node.classList].find((name) => ['oh-hero', 'families-section', 'celebrations-section', 'celebrations-section', 'venue-section', 'save-date-section', 'closing-section'].includes(name))),
      pageWidth: document.documentElement.scrollWidth,
    }
  })
  expect(layout.order).toEqual(['oh-hero', 'families-section', 'celebrations-section', 'celebrations-section', 'venue-section', 'save-date-section', 'closing-section'])
  expect((layout.canvas.left + layout.canvas.right) / 2).toBeCloseTo(720, 0)
  expect(layout.canvas.height).toBeGreaterThan(layout.canvas.width)
  expect(layout.canvas.width).toBeLessThan(900)
  expect(layout.pageWidth).toBe(1440)
})

test('family reveal starts on scroll, completes in about two seconds and stays stationary', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const section = await openFamily(page)
  await expect(section).toHaveAttribute('data-reveal', 'waiting')
  const before = await section.boundingBox()
  const started = Date.now()
  await showFamily(section)
  await expect(section).toHaveAttribute('data-reveal', 'playing')
  await artworkLoaded(section)
  await expect(section).toHaveAttribute('data-reveal', 'complete', { timeout: 4000 })
  const elapsed = Date.now() - started
  expect(elapsed).toBeGreaterThanOrEqual(1400)
  expect(elapsed).toBeLessThan(3500)
  const after = await section.boundingBox()
  expect(after.width).toBeCloseTo(before.width, 0)
  expect(after.height).toBeCloseTo(before.height, 0)
  for (const item of await section.locator('.fa-heading, .fa-invitation, .fa-family, .fa-closing, .fa-landscape').all()) {
    await expect(item).toHaveCSS('opacity', '1')
    await expect(item).toHaveCSS('transform', 'none')
  }
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await showFamily(section)
  await expect(section).toHaveAttribute('data-reveal', 'complete')
  await expect(section.locator('.fa-heading')).toHaveCSS('opacity', '1')
})

test('reduced motion reveals the complete family invitation immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const section = await openFamily(page)
  await expect(section).toHaveAttribute('data-reveal', 'complete')
  await showFamily(section)
  for (const item of await section.locator('.fa-eyebrow, .fa-heading, .fa-invitation, .fa-family, .fa-closing, .fa-landscape').all()) {
    await expect(item).toBeVisible()
    await expect(item).toHaveCSS('opacity', '1')
  }
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
})
