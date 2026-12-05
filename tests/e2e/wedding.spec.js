import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import AxeBuilder from '@axe-core/playwright'
import { wedding } from '../../src/config/wedding.js'
import { skipIntro } from './invitation-setup'

const seriousFindings = (report) => report.violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => ({ id: v.id, nodes: v.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))
async function open(page) {
  await page.goto('/')
  await skipIntro(page)
  await expect(page.locator('.oh-hero')).toBeVisible()
  await expect(page.locator('#hero-title')).toContainText('Murali krishnan')
  await expect(page.locator('#hero-title')).toContainText('Archana')
}
async function share(page) {
  await page.locator('.footer-share').scrollIntoViewIfNeeded()
  await page.locator('.footer-share').click()
}

test('portrait hero replaces the gate, loads its artwork, and preserves the lower sections', async ({ page }, info) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await open(page)
  await expect(page.getByRole('button', { name: 'Open Invitation', exact: true })).toHaveCount(0)
  await expect(page.locator('.site-header')).toHaveCount(0)
  await expect(page.locator('main > section')).toHaveCount(7)
  await expect(page.locator('#couple, .couple-section')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Meet the couple', exact: true })).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(page.locator('.oh-blessings-heading, .oh-deity-names')).toHaveCount(0)
  const composition = await page.locator('.oh-hero').evaluate((hero) => {
    const monogram = hero.querySelector('.oh-monogram').getBoundingClientRect()
    const symbols = hero.querySelector('.oh-divine-symbols').getBoundingClientRect()
    const heading = hero.querySelector('.oh-wedding-heading').getBoundingClientRect()
    return { centerOffset: Math.abs((monogram.left + monogram.right) / 2 - innerWidth / 2), symbolsBottom: symbols.bottom, monogramTop: monogram.top, monogramBottom: monogram.bottom, headingTop: heading.top }
  })
  expect(composition.centerOffset).toBeLessThan(2)
  expect(composition.monogramBottom).toBeLessThanOrEqual(composition.headingTop)
  expect(composition.symbolsBottom).toBeLessThanOrEqual(composition.monogramTop)
  await expect(page.locator('.oh-welcome, .oh-golden-divider, .oh-beginning, .oh-tagline, .oh-date-badge, .oh-name-flourishes')).toHaveCount(0)
  await expect(page.locator('.oh-wedding-heading')).toHaveText('THE WEDDING OF')
  for (const title of ['Together with our families', '^Our Reception$', '^OUR WEDDING$', '^Venue$']) await expect(page.getByRole('heading', { name: new RegExp(title, 'i') })).toBeVisible()
  for (const image of await page.locator('img').all()) {
    // Reduced motion hides decorative petals; their assets should still decode.
    if (await image.isVisible()) await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: info.outputPath('invitation-hero.png') })
  await page.locator('.oh-canvas').screenshot({ path: info.outputPath('portrait-invitation.png') })
  await page.locator('#celebrations').scrollIntoViewIfNeeded()
  await page.screenshot({ path: info.outputPath('unchanged-celebrations.png') })
  await expect(page.locator('.music-button')).toBeEnabled()
  await expect(page.locator('audio')).toHaveCount(1)
  await expect(page.locator('audio')).toHaveAttribute('src', '/audio/wedding-music.mp3')
  expect(errors).toEqual([])
})

test('names, symbols and date remain inside the frame at every supported width', async ({ page }) => {
  await open(page)
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 375, 390, 600, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth > innerWidth), { message: `horizontal overflow at ${width}px` }).toBe(false)
    // Measure the visible date pieces; the separate clipped accessible label
    // deliberately retains a full readable date for screen readers.
    for (const selector of ['.oh-groom', '.oh-bride', '.oh-date-weekday', '.oh-date-month', '.oh-date-number', '.oh-date-year', '.oh-location']) {
      const bounds = await page.locator(selector).evaluate((element) => {
        const range = document.createRange(); range.selectNodeContents(element)
        const rect = range.getBoundingClientRect()
        return { left: rect.left, right: rect.right }
      })
      expect(bounds.left, `${selector} left at ${width}px`).toBeGreaterThanOrEqual(0)
      expect(bounds.right, `${selector} right at ${width}px`).toBeLessThanOrEqual(width)
    }
  }
})

test('calendar downloads preserve event times and Maps uses the configured venue destination', async ({ page }) => {
  await open(page)
  for (const [id, start, end] of [['reception', '20270207T123000Z', '20270207T153000Z'], ['wedding', '20270208T003000Z', '20270208T013000Z']]) {
    const downloadPromise = page.waitForEvent('download')
    await page.locator(`[data-event="${id}"] .event-calendar`).click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe(`${id}.ics`)
    const content = await readFile(await download.path(), 'utf8')
    expect(content).toContain(`DTSTART:${start}\r\n`)
    expect(content).toContain(`DTEND:${end}\r\n`)
  }
  const link = page.getByRole('link', { name: /Scan or Tap for Directions.*Google Maps/i })
  await expect(link).toHaveAttribute('href', wedding.venue.mapsUrl)
  await expect(link).toHaveAttribute('target', '_blank')
})

test('footer sharing copies the live URL and offers an accessible manual fallback', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined })
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copiedInvitation = text } } })
  })
  await open(page)
  await share(page)
  await expect.poll(() => page.evaluate(() => window.copiedInvitation)).toBe('http://127.0.0.1:5173/')
  await expect(page.getByRole('status')).toContainText('Invitation link copied')
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }); document.execCommand = () => false })
  await share(page)
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('textbox')).toBeFocused()
  await page.getByRole('button', { name: 'Done', exact: true }).focus()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Close share invitation' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('.footer-share')).toBeFocused()
})

test('coordinated opening finishes once and does not restart when scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await open(page)
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'false')
  await expect(page.getByRole('button', { name: 'Continue to invitation' })).toHaveAttribute('tabindex', '-1')
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true', { timeout: 10000 })
  await expect(page.locator('.oh-groom')).toHaveCSS('opacity', '1')
  await expect(page.locator('.oh-bride')).toHaveCSS('opacity', '1')
  await expect(page.getByRole('button', { name: 'Continue to invitation' })).toBeVisible()
  const petals = page.locator('.oh-falling-petals')
  await expect(petals).toBeVisible()
  await expect(petals).toHaveAttribute('aria-hidden', 'true')
  await expect(petals).toHaveCSS('pointer-events', 'none')
  await expect(petals).toHaveCSS('overflow', 'clip')
  const petal = petals.locator('span').first()
  const initialTransform = await petal.evaluate((element) => getComputedStyle(element).transform)
  await expect.poll(() => petal.evaluate((element) => getComputedStyle(element).transform)).not.toBe(initialTransform)
  await page.locator('#venue').scrollIntoViewIfNeeded()
  await page.locator('.oh-names').scrollIntoViewIfNeeded()
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
  await expect(page.locator('.oh-couple-layer')).toHaveCSS('opacity', '1')
})

test('interrupted animations recover into the readable finished invitation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await open(page)
  await page.locator('.oh-hero').evaluate((hero) => hero.getAnimations({ subtree: true }).forEach((animation) => animation.cancel()))
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true', { timeout: 10000 })
  for (const selector of ['.oh-groom', '.oh-bride', '.oh-date', '.oh-location', '.oh-couple-layer']) await expect(page.locator(selector)).toHaveCSS('opacity', '1')
  await expect(page.locator('.oh-ornamental-frame')).toHaveCSS('opacity', '1')
})

test('native sharing receives the live URL and cancellation stays quiet', async ({ page }) => {
  await page.addInitScript(() => { navigator.share = async (payload) => { window.sharedInvitation = payload } })
  await open(page)
  await share(page)
  await expect.poll(() => page.evaluate(() => window.sharedInvitation?.url)).toBe('http://127.0.0.1:5173/')
  await page.evaluate(() => { navigator.share = async () => { throw new DOMException('Cancelled', 'AbortError') } })
  await share(page)
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('IST countdown stops at zero and reduced motion reveals the hero immediately', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-02-07T06:00:00+05:30'))
  await open(page)
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
  await expect(page.locator('.oh-groom')).toHaveCSS('opacity', '1')
  await expect(page.locator('.oh-falling-petals')).toBeHidden()
  await expect(page.locator('.oh-falling-petals span').first()).toHaveCSS('animation-name', 'none')
  await expect(page.locator('#save-the-date .sd-value')).toHaveText(['01', '00', '00', '00'])
  await page.clock.setFixedTime(new Date('2027-02-08T07:00:00+05:30'))
  await expect(page.locator('#save-the-date .sd-value')).toHaveText(['00', '00', '00', '00'])
  await expect(page.getByRole('heading', { name: 'Save the Date', exact: true })).toBeVisible()
})

test('revised invitation has no serious accessibility violations', async ({ page }) => {
  await open(page)
  expect(seriousFindings(await new AxeBuilder({ page }).analyze())).toEqual([])
})
