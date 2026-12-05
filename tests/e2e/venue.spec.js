import { test, expect } from '@playwright/test'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'
import { wedding } from '../../src/config/wedding.js'
import { skipIntro } from './invitation-setup'

const phoneSizes = [[320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932]]
const previousHeights = { 320: 570.297, 360: 576.234, 375: 581.266, 390: 589.609, 412: 603.656, 430: 615.094 }
const addressLines = ['Velagoundan Pudhur, Omalur,', 'Omalur–Tharamangalam Main Road,', 'Salem, Tamil Nadu.']
const qrName = /Scan or Tap for Directions.*Google Maps/i

async function openVenue(page) {
  await page.goto('/')
  await skipIntro(page)
  const section = page.locator('#venue.venue-stationery')
  await expect(section).toBeAttached()
  await page.evaluate(() => document.fonts.ready)
  return section
}

async function showVenue(section) {
  await section.evaluate(async (element) => {
    window.scrollTo({ top: scrollY + element.getBoundingClientRect().top, behavior: 'instant' })
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

async function artworkLoaded(section) {
  const images = section.locator('.ve-background-top img, .ve-background-bottom img')
  await expect(images).toHaveCount(2)
  for (const image of await images.all()) {
    await expect.poll(() => image.evaluate((node) => node.complete && node.naturalWidth > 0 && node.naturalHeight > 0)).toBe(true)
    await image.evaluate((node) => node.decode())
  }
  await section.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

async function mapPopup(page, action) {
  await page.context().route('https://www.google.com/maps/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Wedding venue directions</title>' }))
  const popupPromise = page.waitForEvent('popup')
  await action()
  const popup = await popupPromise
  await expect(popup).toHaveURL(wedding.venue.mapsUrl)
  await popup.close()
}

for (const [width, height] of phoneSizes) {
  test(`common venue remains compact and readable at ${width} by ${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height })
    const section = await openVenue(page)
    await showVenue(section)
    await artworkLoaded(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'complete')
    const layout = await section.evaluate((element) => {
      const rect = element.getBoundingClientRect()
      const canvas = element.querySelector('.ve-canvas').getBoundingClientRect()
      const selectors = ['#venue-title', '.ve-hall', '.ve-name', '.ve-address', '.venue-qr', '.ve-closing', '.ve-divider']
      return {
        rect: rect.toJSON(), canvas: canvas.toJSON(), pageWidth: document.documentElement.scrollWidth,
        before: { id: element.previousElementSibling.id, bottom: element.previousElementSibling.getBoundingClientRect().bottom },
        after: { className: element.nextElementSibling.className, top: element.nextElementSibling.getBoundingClientRect().top },
        items: selectors.map((selector) => ({ selector, rect: element.querySelector(selector).getBoundingClientRect().toJSON() })),
        text: [...element.querySelectorAll('#venue-title, .ve-name, .ve-address, .ve-closing, .venue-qr-caption')].map((node) => {
          const range = document.createRange()
          range.selectNodeContents(node)
          return { selector: node.className || node.id, rect: range.getBoundingClientRect().toJSON(), size: parseFloat(getComputedStyle(node).fontSize) }
        }),
        qr: element.querySelector('.venue-qr-code').getBoundingClientRect().toJSON(),
        art: [...element.querySelectorAll('.ve-background-top img, .ve-background-bottom img')].map((image) => ({
          rect: image.getBoundingClientRect().toJSON(), naturalRatio: image.naturalWidth / image.naturalHeight,
        })),
      }
    })
    expect(layout.pageWidth).toBe(width)
    expect(layout.rect.width).toBeCloseTo(width, 0)
    expect(layout.rect.height).toBeGreaterThan(0)
    expect(layout.rect.height, 'simplifying the venue heading must not increase the section height').toBeLessThanOrEqual(previousHeights[width] + 1)
    expect(layout.before.id).toBe('wedding')
    expect(layout.before.bottom).toBeCloseTo(layout.rect.top, 0)
    expect(layout.after.className).toContain('save-date-section')
    expect(layout.after.top).toBeCloseTo(layout.rect.bottom, 0)
    let previousBottom = layout.rect.top
    for (const item of layout.items) {
      expect(item.rect.top, `${item.selector} overlaps preceding content`).toBeGreaterThanOrEqual(previousBottom - 1)
      expect(item.rect.left, `${item.selector} left edge`).toBeGreaterThanOrEqual(layout.canvas.left - 1)
      expect(item.rect.right, `${item.selector} right edge`).toBeLessThanOrEqual(layout.canvas.right + 1)
      expect(item.rect.bottom, `${item.selector} bottom edge`).toBeLessThanOrEqual(layout.rect.bottom)
      previousBottom = item.rect.bottom
    }
    for (const text of layout.text) {
      expect(text.rect.left, `${text.selector} text left edge`).toBeGreaterThanOrEqual(layout.canvas.left)
      expect(text.rect.right, `${text.selector} text right edge`).toBeLessThanOrEqual(layout.canvas.right)
      if (/ve-address|ve-closing/.test(text.selector)) expect(text.size).toBeGreaterThanOrEqual(13)
      if (text.selector === 've-name') expect(text.size).toBeGreaterThanOrEqual(20)
    }
    expect(layout.qr.width).toBeGreaterThanOrEqual(160)
    expect(layout.qr.width).toBeLessThanOrEqual(180)
    expect(layout.qr.height).toBeCloseTo(layout.qr.width, 0)
    for (const item of layout.items.filter((item) => ['.ve-name', '.ve-address', '.venue-qr'].includes(item.selector))) {
      expect(item.rect.left, `${item.selector} must leave the left lotus margin clear`).toBeGreaterThanOrEqual(layout.canvas.left + layout.canvas.width * .12)
      expect(item.rect.right, `${item.selector} must leave the right lotus margin clear`).toBeLessThanOrEqual(layout.canvas.right - layout.canvas.width * .12)
    }
    for (const art of layout.art) {
      const renderedRatio = art.rect.width / art.rect.height
      expect(art.naturalRatio, 'the simplified artwork must preserve the original portrait proportions').toBeCloseTo(941 / 1672, 3)
      expect(renderedRatio, 'the background image itself must remain unstretched').toBeCloseTo(art.naturalRatio, 3)
    }
    await section.screenshot({ path: info.outputPath(`venue-${width}x${height}.png`) })
    if (width === 390) {
      await page.setViewportSize({ width, height: 640 })
      await showVenue(section)
      expect((await section.boundingBox()).height, 'venue height must follow its content instead of the viewport').toBeCloseTo(layout.rect.height, 0)
    }
  })
}

test('the venue appears once with live address text immediately after both celebrations', async ({ page }) => {
  const section = await openVenue(page)
  await showVenue(section)
  await expect(section.locator('.ve-eyebrow')).toHaveCount(0)
  await expect(section.locator('.ve-pin')).toHaveCount(0)
  await expect(section.getByRole('heading', { name: 'Venue', exact: true })).toHaveCount(1)
  await expect(section.locator('#venue-title')).toHaveText('Venue')
  await expect(section.locator('#venue-title em')).toHaveText('Venue')
  await expect(section.locator('.ve-name')).toHaveText('SSKR Thirumana Mahal')
  await expect(section.locator('svg.ve-hall')).toHaveAttribute('aria-hidden', 'true')
  expect(wedding.venue.addressLines).toEqual(addressLines)
  expect(await section.locator('.ve-address').innerText()).toBe(addressLines.join('\n'))
  await expect(section.locator('.ve-closing')).toHaveText('We look forward to celebrating with you.')
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(section.locator('a')).toHaveCount(1)
  await expect(section.locator('.venue-art, .venue-art-inner, .venue-grid')).toHaveCount(0)
  await expect(page.locator('#celebrations .ce-venue, #wedding .ce-venue')).toHaveCount(2)
  await expect(page.locator('#celebrations .venue-qr, #celebrations a')).toHaveCount(0)
  await expect(page.locator('main .venue-qr')).toHaveCount(1)
})

test('desktop keeps the invitation centered and preserves the existing section order', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const section = await openVenue(page)
  await showVenue(section)
  await artworkLoaded(section)
  const layout = await section.evaluate((element) => ({
    canvas: element.querySelector('.ve-canvas').getBoundingClientRect().toJSON(),
    pageWidth: document.documentElement.scrollWidth,
    order: [...document.querySelectorAll('main > section')].map((node) => [...node.classList].find((name) => ['oh-hero', 'families-section', 'celebrations-section', 'celebrations-section', 'venue-section', 'save-date-section', 'closing-section'].includes(name))),
  }))
  expect(layout.pageWidth).toBe(1440)
  expect(layout.canvas.width).toBeLessThanOrEqual(580)
  expect((layout.canvas.left + layout.canvas.right) / 2).toBeCloseTo(720, 0)
  expect(layout.order).toEqual(['oh-hero', 'families-section', 'celebrations-section', 'celebrations-section', 'venue-section', 'save-date-section', 'closing-section'])
})

test('the lotus artwork is softened in its asset while the hands retain their localized veil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const section = await openVenue(page)
  await showVenue(section)
  await artworkLoaded(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
  const art = section.locator('.ve-stationery-art')
  await expect(art).toHaveCSS('opacity', '1')
  for (const layer of await art.locator('.ve-background-top, .ve-background-bottom, img').all()) await expect(layer).toHaveCSS('opacity', '1')
  for (const image of await art.locator('img').all()) {
    await expect(image).toHaveAttribute('src', /\/images\/venue\/.*lotus.*\.webp$/)
    await expect(image).not.toHaveAttribute('src', '/images/venue/divine-hands-lotus-no-top-ornaments.webp')
    await expect(image).toHaveCSS('clip-path', 'none')
    await expect(image).toHaveCSS('transform', 'none')
  }
  const layout = await section.evaluate((element) => {
    const veil = element.querySelector('.ve-hand-veil')
    const style = getComputedStyle(veil)
    return {
      canvas: element.querySelector('.ve-canvas').getBoundingClientRect().toJSON(),
      veil: veil.getBoundingClientRect().toJSON(),
      sourceTop: element.querySelector('.ve-background-top img').getBoundingClientRect().toJSON(),
      feather: `${style.maskImage} ${style.backgroundImage}`,
    }
  })
  expect(layout.sourceTop.top, 'the simplified artwork must show its original top edge instead of cropping ornaments away with CSS').toBeCloseTo(layout.canvas.top, 0)
  expect(layout.sourceTop.left).toBeCloseTo(layout.canvas.left, 0)
  expect(layout.sourceTop.width).toBeCloseTo(layout.canvas.width, 0)
  expect(layout.veil.top, 'the hands treatment must remain localized beneath the heading').toBeGreaterThan(layout.canvas.top + layout.canvas.height * .1)
  expect(layout.veil.height, 'only the hands region should receive the ivory treatment').toBeLessThan(layout.canvas.height * .8)
  expect(layout.veil.bottom).toBeLessThanOrEqual(layout.canvas.bottom)
  expect(layout.feather, 'the localized ivory treatment should have a soft feathered edge').toContain('gradient')
})

test('the rendered SVG QR decodes at its real mobile size with an unobstructed white quiet zone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const section = await openVenue(page)
  await showVenue(section)
  const link = section.getByRole('link', { name: qrName })
  await expect(link).toHaveAttribute('href', wedding.venue.mapsUrl)
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', /noopener/)
  await expect(link).toHaveAttribute('rel', /noreferrer/)
  await expect(link.locator('.venue-qr-caption')).toHaveText(/Scan or Tap\s*for Directions/)
  await expect(link.locator('.venue-qr-caption')).toHaveCSS('font-style', 'italic')
  await expect(link.locator('.venue-qr-frame, .venue-qr-pin, .venue-qr-divider, .lotus')).toHaveCount(0)
  const square = link.locator('.venue-qr-square')
  await expect(square).toHaveCount(1)
  await expect(square).toHaveCSS('border-radius', '0px')
  const squareLayout = await link.evaluate((element) => {
    const square = element.querySelector('.venue-qr-square')
    const frame = square.getBoundingClientRect()
    const inner = element.querySelector('.venue-qr-inner')
    const innerRect = inner.getBoundingClientRect()
    const qr = element.querySelector('.venue-qr-code').getBoundingClientRect()
    const caption = element.querySelector('.venue-qr-caption')
    const text = document.createRange()
    text.selectNodeContents(caption)
    const textLines = [...text.getClientRects()].map((rect) => Math.round(rect.top))
    return {
      link: element.getBoundingClientRect().toJSON(), frame: frame.toJSON(), inner: innerRect.toJSON(), qr: qr.toJSON(), caption: caption.getBoundingClientRect().toJSON(),
      innerPadding: getComputedStyle(inner).padding,
      captionLines: [...new Set(textLines)].length,
      padding: [qr.left - frame.left, frame.right - qr.right, qr.top - frame.top, frame.bottom - qr.bottom],
      borders: ['::before', '::after'].map((pseudo) => {
        const style = getComputedStyle(square, pseudo)
        return { content: style.content, radius: style.borderRadius, width: parseFloat(style.borderTopWidth), color: style.borderTopColor }
      }),
    }
  })
  expect(squareLayout.frame.width).toBeCloseTo(squareLayout.frame.height, 0)
  expect(squareLayout.caption.top, 'the caption belongs below the square frame').toBeGreaterThanOrEqual(squareLayout.frame.bottom + 3)
  expect(squareLayout.caption.bottom).toBeLessThanOrEqual(squareLayout.link.bottom + 1)
  expect(squareLayout.captionLines, 'the directions caption must stay on one line').toBe(1)
  expect(squareLayout.innerPadding, 'the SVG quiet zone should provide its own clear margin without extra inner padding').toBe('0px')
  for (const edge of ['left', 'right', 'top', 'bottom']) expect(squareLayout.qr[edge], `QR must fill its inner box at the ${edge} edge`).toBeCloseTo(squareLayout.inner[edge], 0)
  for (const padding of squareLayout.padding) {
    expect(padding, 'the QR must leave exactly the equal outer frame margin').toBeCloseTo(8, 0)
    expect(padding).toBeCloseTo(squareLayout.padding[0], 0)
  }
  for (const border of squareLayout.borders) {
    expect(border.content).not.toBe('none')
    expect(border.radius).toBe('0px')
    expect(border.width).toBeGreaterThan(0)
    expect(border.width).toBeLessThanOrEqual(2)
  }
  const qr = link.locator('svg.venue-qr-code')
  await expect(qr).toHaveCount(1)
  const geometry = await qr.evaluate((node) => {
    const { x, y, width, height } = node.querySelector('path[fill="#000000"]').getBBox()
    return {
      viewBox: node.viewBox.baseVal.width,
      modules: { x, y, width, height },
      background: node.querySelector('path').getAttribute('fill'),
    }
  })
  expect(geometry.background).toBe('#FFFFFF')
  expect(geometry.modules.x).toBeGreaterThanOrEqual(4)
  expect(geometry.modules.y).toBeGreaterThanOrEqual(4)
  expect(geometry.modules.x + geometry.modules.width).toBeLessThanOrEqual(geometry.viewBox - 4)
  expect(geometry.modules.y + geometry.modules.height).toBeLessThanOrEqual(geometry.viewBox - 4)
  const png = PNG.sync.read(await qr.screenshot({ animations: 'disabled', scale: 'css' }))
  const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height, { inversionAttempts: 'dontInvert' })
  expect(decoded, 'the displayed QR should scan without needing a larger source image').not.toBeNull()
  expect(decoded.data).toBe(wedding.venue.mapsUrl)
  const quietPixels = Math.max(1, Math.floor(4 * png.width / geometry.viewBox) - 1)
  // A fractional CSS position rounds the screenshot crop outward by one pixel;
  // the page's faint stationery texture can also dither white by a few levels.
  const obstructedQuietPixels = []
  for (let y = 1; y < png.height - 1; y++) for (let x = 1; x < png.width - 1; x++) {
    if (x >= quietPixels && x < png.width - quietPixels && y >= quietPixels && y < png.height - quietPixels) continue
    const offset = (y * png.width + x) * 4
    if (Math.min(png.data[offset], png.data[offset + 1], png.data[offset + 2]) < 245 || png.data[offset + 3] !== 255) obstructedQuietPixels.push({ x, y })
  }
  expect(obstructedQuietPixels, 'all four quiet-zone edges must remain white and free of decoration').toEqual([])
  await mapPopup(page, () => link.locator('.venue-qr-caption').click())
})

test('the square QR and its caption open the same destination from the keyboard', async ({ page }) => {
  const section = await openVenue(page)
  await showVenue(section)
  const link = section.getByRole('link', { name: qrName })
  await link.focus()
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-style', 'solid')
  await mapPopup(page, () => page.keyboard.press('Enter'))
})

test('the coordinated venue reveal finishes once within about 1.8 seconds with no layout shift', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const section = await openVenue(page)
  await expect(section).toHaveAttribute('data-reveal-state', 'waiting')
  const before = await section.boundingBox()
  const started = Date.now()
  await showVenue(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'revealing')
  await expect(section).toHaveAttribute('data-reveal-state', 'complete', { timeout: 2500 })
  const elapsed = Date.now() - started
  expect(elapsed).toBeGreaterThanOrEqual(1350)
  expect(elapsed).toBeLessThan(2500)
  const after = await section.boundingBox()
  expect(after.width).toBeCloseTo(before.width, 0)
  expect(after.height).toBeCloseTo(before.height, 0)
  for (const item of await section.locator('#venue-title, .ve-hall, .ve-name, .ve-address, .venue-qr, .ve-closing, .ve-divider').all()) {
    await expect(item).toHaveCSS('opacity', '1')
    await expect(item).toHaveCSS('transform', 'none')
  }
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await showVenue(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
})

test('reduced motion displays the complete stationery immediately without animating the QR', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const section = await openVenue(page)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
  await showVenue(section)
  for (const item of await section.locator('#venue-title, .ve-hall, .ve-name, .ve-address, .venue-qr, .ve-closing, .ve-divider').all()) {
    await expect(item).toBeVisible()
    await expect(item).toHaveCSS('opacity', '1')
  }
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
})
