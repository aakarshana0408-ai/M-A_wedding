import { test, expect } from '@playwright/test'
import { wedding } from '../../src/config/wedding.js'
import { skipIntro } from './invitation-setup'

const groom = 'Murali krishnan'
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur'
const phoneSizes = [[320, 568], [390, 844], [430, 932]]

async function open(page) {
  await page.goto('/')
  await skipIntro(page)
  await page.evaluate(() => document.fonts.ready)
  await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
}

for (const [width, height] of phoneSizes) {
  test(`the corrected name remains on one line in the unchanged invitation at ${width} by ${height}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'The mobile project checks actual touch phone layouts.')
    await page.setViewportSize({ width, height })
    await open(page)
    await expect(page.locator('.oh-groom')).toHaveText(groom)
    await expect(page.locator('.cl-groom')).toHaveText(groom)
    const geometry = await page.evaluate(() => {
      const names = ['.oh-groom', '.cl-groom'].map(selector => {
        const node = document.querySelector(selector)
        const range = document.createRange()
        range.selectNodeContents(node)
        const canvas = node.closest('.oh-canvas, .cl-canvas').getBoundingClientRect()
        const style = getComputedStyle(node)
        return { selector, lines: [...range.getClientRects()].filter(rect => rect.width > 0).map(rect => rect.toJSON()), canvas: canvas.toJSON(), font: style.fontFamily, weight: style.fontWeight }
      })
      return { hero: document.querySelector('.oh-hero').getBoundingClientRect().toJSON(), names, pageWidth: document.documentElement.scrollWidth }
    })
    expect(geometry.pageWidth).toBe(width)
    expect(geometry.hero.height).toBeCloseTo(height, 0)
    for (const name of geometry.names) {
      expect(name.font).toContain('Cormorant Garamond')
      expect(name.weight).toBe('500')
      expect(name.lines, `${name.selector} must not wrap the corrected name`).toHaveLength(1)
      expect(name.lines[0].left).toBeGreaterThanOrEqual(name.canvas.left)
      expect(name.lines[0].right).toBeLessThanOrEqual(name.canvas.right)
    }
    await page.locator('.oh-hero').screenshot({ path: info.outputPath(`corrected-hero-${width}.png`) })
    await page.locator('#closing').scrollIntoViewIfNeeded()
    await page.locator('#closing').screenshot({ path: info.outputPath(`corrected-closing-${width}.png`) })
  })
}

test('family cities, venue address and the existing Maps destination are exact', async ({ page }) => {
  await open(page)
  await expect(page.locator('.fa-name')).toHaveText(['V. Gnanavel', 'S. Usharani', 'T. Jaysankar', 'J. Jaya'])
  await expect(page.locator('.fa-address')).toHaveText(['Salem', 'Coimbatore'])
  await expect(page.locator('.families-section')).not.toContainText(/Narasothipatty|P\.N\.|Pudhur|Salem\s*[–-]\s*4/)
  await expect(page.locator('#venue .ve-name')).toHaveText('SSKR Thirumana Mahal')
  expect(await page.locator('#venue .ve-address').innerText()).toBe('Velagoundan Pudhur, Omalur,\nOmalur–Tharamangalam Main Road,\nSalem, Tamil Nadu.')
  await expect(page.locator('#venue .venue-qr')).toHaveAttribute('href', mapsUrl)
  expect(wedding.venue.mapsUrl).toBe(mapsUrl)
  expect(wedding.date).toBe('2027-02-08T06:00:00+05:30')
  await expect(page.locator('audio')).toHaveCount(1)
  await expect(page.locator('audio')).toHaveAttribute('src', '/audio/wedding-music.mp3')
})

test('native sharing and live metadata use the corrected groom name', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: async payload => { window.correctedShare = payload } })
  })
  await open(page)
  await expect(page).toHaveTitle(new RegExp(`${groom} & Archana`))
  for (const selector of ['meta[property="og:title"]', 'meta[property="og:image:alt"]', 'meta[name="twitter:title"]']) {
    await expect(page.locator(selector)).toHaveAttribute('content', new RegExp(groom))
    await expect(page.locator(selector)).not.toHaveAttribute('content', /Muralikrishnan/)
  }
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    await expect(page.locator(selector)).not.toHaveAttribute('content', /Muralikrishnan/)
  }
  await page.locator('#footer').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Share invitation', exact: true }).click()
  await expect.poll(() => page.evaluate(() => window.correctedShare)).toEqual({
    title: `${groom} & Archana — Wedding Invitation`,
    text: expect.stringContaining(groom),
    url: 'https://murali-archana.vercel.app/',
  })
  expect(await page.locator('body').innerText()).not.toContain('Muralikrishnan')
})
