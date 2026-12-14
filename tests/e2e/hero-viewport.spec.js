import { test, expect } from '@playwright/test'
import { skipIntro } from './invitation-setup'

const sizes = [[360, 640], [375, 667], [390, 844], [393, 852], [412, 915], [430, 932]]
const content = ['.oh-blessings', '.oh-monogram', '.oh-wedding-heading', '.oh-groom', '.oh-ampersand', '.oh-bride', '.oh-date', '.oh-location', '.oh-swipe', '.oh-couple']

async function ready(page) {
  await page.goto('/')
  await skipIntro(page)
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-phase', 'complete')
  await page.evaluate(() => document.fonts.ready)
}

for (const [width, height] of sizes) {
  test(`complete invitation fits ${width} × ${height} without scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await ready(page)
    const layout = await page.evaluate((selectors) => {
      const hero = document.querySelector('.oh-hero'), r = hero.getBoundingClientRect()
      const name = document.createRange(); name.selectNodeContents(document.querySelector('.oh-groom'))
      const canvas = document.querySelector('.oh-canvas').getBoundingClientRect()
      const blessings = document.querySelector('.oh-blessings').getBoundingClientRect()
      const frameCrossesBlessings = [...document.querySelectorAll('.oh-frame-line')].some((path) => {
        const length = path.getTotalLength(), matrix = path.getScreenCTM()
        for (let sample = 0; sample <= 1000; sample++) {
          const point = path.getPointAtLength(length * sample / 1000).matrixTransform(matrix)
          if (point.x >= blessings.left - 1 && point.x <= blessings.right + 1 && point.y >= blessings.top - 1 && point.y <= blessings.bottom + 1) return true
        }
        return false
      })
      return {
        heroHeight: r.height, nextTop: hero.nextElementSibling.getBoundingClientRect().top,
        pageWidth: document.documentElement.scrollWidth, scrollY,
        groomLines: name.getClientRects().length,
        frameCrossesBlessings, canvas: canvas.toJSON(),
        background: document.querySelector('.oh-background-elements').getBoundingClientRect().toJSON(),
        couple: document.querySelector('.oh-couple-layer').getBoundingClientRect().toJSON(),
        items: selectors.map((selector) => ({ selector, rect: document.querySelector(selector).getBoundingClientRect().toJSON() })),
      }
    }, content)
    expect(layout.heroHeight).toBeCloseTo(height, 0)
    expect(layout.nextTop).toBeCloseTo(height, 0)
    expect(layout.scrollY).toBe(0)
    expect(layout.pageWidth).toBe(width)
    expect(layout.groomLines).toBe(1)
    expect(layout.frameCrossesBlessings, 'temple arch crosses the divine symbols').toBe(false)
    expect(layout.background.bottom, 'background and couple need one ground line').toBeCloseTo(layout.couple.bottom, 0)
    expect(layout.background.left).toBeGreaterThanOrEqual(layout.canvas.left + layout.canvas.width * .02)
    expect(layout.background.right).toBeLessThanOrEqual(layout.canvas.right - layout.canvas.width * .02)
    let bottom = 0
    for (const { selector, rect } of layout.items) {
      expect(rect.top, `${selector} overlaps preceding content`).toBeGreaterThanOrEqual(bottom - 1)
      expect(rect.left, `${selector} left`).toBeGreaterThanOrEqual(0)
      expect(rect.right, `${selector} right`).toBeLessThanOrEqual(width)
      expect(rect.bottom, `${selector} clipped below the screen`).toBeLessThanOrEqual(height)
      expect(rect.height).toBeGreaterThan(0)
      bottom = rect.bottom
    }
    const monogram = layout.items.find((item) => item.selector === '.oh-monogram').rect
    expect(monogram.height).toBeGreaterThanOrEqual(110)
    expect(monogram.height).toBeLessThanOrEqual(160)
    expect(monogram.width).toBeCloseTo(monogram.height, 0)
    await expect(page.locator('.oh-monogram-artwork')).toHaveCSS('object-fit', 'contain')
    await expect(page.locator('.oh-monogram-artwork')).toHaveAttribute('src', '/images/monogram.png')
  })
}

test('swipe control scrolls to the following section while the website remains scrollable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await ready(page)
  await page.getByRole('button', { name: 'Scroll to Explore', exact: true }).click()
  await expect.poll(() => page.locator('.families-section').evaluate((element) => Math.abs(element.getBoundingClientRect().top))).toBeLessThan(1)
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0)
})

test('short windows and enlarged text grow the card without covering the next section', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 480 })
  await ready(page)
  for (const fontSize of ['16px', '32px']) {
    await page.evaluate((font) => { document.documentElement.style.fontSize = font }, fontSize)
    const bounds = await page.evaluate(() => {
      const hero = document.querySelector('.oh-hero'), r = hero.getBoundingClientRect()
      return { height: r.height, nextTop: hero.nextElementSibling.getBoundingClientRect().top, contentBottom: document.querySelector('.oh-couple').getBoundingClientRect().bottom }
    })
    expect(bounds.height).toBeGreaterThanOrEqual(480)
    expect(bounds.nextTop).toBeCloseTo(bounds.height, 0)
    expect(bounds.contentBottom).toBeLessThanOrEqual(bounds.nextTop)
  }
})
