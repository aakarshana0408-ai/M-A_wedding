import { test, expect } from '@playwright/test'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { wedding, events as configuredEvents } from '../../src/config/wedding.js'
import { skipIntro } from './invitation-setup'

const phoneSizes = [[320, 568], [360, 640], [375, 667], [390, 844], [430, 932]]
const events = [
  { id: 'reception', selector: '#celebrations', heading: 'Our Reception', day: 'SUNDAY', date: /FEBRUARY\s*07\s*2027/, dayNumber: '07', dateTime: '2027-02-07', source: 'reception-reference-clean.webp' },
  { id: 'wedding', selector: '#wedding', heading: 'Our Wedding', day: 'MONDAY', date: /08\s*FEBRUARY\s*2027/, dayNumber: '08', dateTime: '2027-02-08', source: 'wedding-temple-ivory.webp' },
]

async function openEvents(page) {
  await page.goto('/')
  await skipIntro(page)
  await expect(page.locator('.celebrations-invitation')).toHaveCount(2)
  await page.evaluate(() => document.fonts.ready)
  return events.map((event) => page.locator(`${event.selector}.celebrations-invitation`))
}

async function showSection(section) {
  await section.evaluate((element) => window.scrollTo({ top: scrollY + element.getBoundingClientRect().top, behavior: 'instant' }))
}

async function artworkLoaded(section) {
  for (const image of await section.locator('.ce-background img').all()) {
    await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true)
    await image.evaluate((element) => element.decode())
  }
  await section.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

async function liveDetails(section, event) {
  const configured = configuredEvents.find((item) => item.id === event.id)
  await expect(section).toHaveClass(new RegExp(`ce-${event.id}-page`))
  await expect(section.getByRole('heading', { name: event.heading, exact: true })).toHaveCount(1)
  await expect(section.locator('.ce-weekday')).toHaveText(event.day)
  await expect(section.locator('.ce-date')).toHaveText(event.date)
  await expect(section.locator('.ce-date time')).toHaveAttribute('datetime', event.dateTime)
  await expect(section.locator('.ce-time')).toHaveText(`${configured.timeLabel} IST`)
  await expect(section.locator('.ce-time svg')).toHaveCount(1)
  await expect(section.locator('button.event-calendar')).toHaveAccessibleName(/Add .* to calendar/)
  await expect(section.locator('.ce-venue')).toHaveText(event.id === 'reception' ? /SSKR THIRUMANA MAHAL\s*OMALUR/ : /SSKR Thirumana Mahal\s*Omalur/)
  await expect(section.locator('.ce-venue svg')).toHaveCount(1)
  await expect(section.locator('.event-card, .ce-date-frame, .venue-qr, iframe, a')).toHaveCount(0)
  await expect(section).not.toContainText('Velagoundan')
  await expect(section.locator('.ce-background img').first()).toHaveAttribute('src', `/images/celebrations/${event.source}`)
  if (event.id === 'wedding') {
    await expect(section.locator('.ce-invitation-line')).toHaveText('We invite you to')
    await expect(section.locator('.ce-wedding-day')).toHaveText('08')
    await expect(section.locator('.ce-wedding-month')).toHaveText('FEBRUARY')
    await expect(section.locator('.ce-wedding-year')).toHaveText('2027')
  }
}

for (const [width, height] of phoneSizes) {
  test(`both separate event invitations fit a phone screen at ${width} by ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    const sections = await openEvents(page)
    for (const [index, section] of sections.entries()) {
      const event = events[index]
      await showSection(section)
      await artworkLoaded(section)
      await expect(section).toHaveAttribute('data-reveal-state', 'complete')
      await liveDetails(section, event)
      const layout = await section.evaluate((element) => {
        const canvas = element.querySelector('.ce-canvas').getBoundingClientRect()
        const textBounds = (node) => { const range = document.createRange(); range.selectNodeContents(node); return range.getBoundingClientRect().toJSON() }
        const inkHeight = (node) => {
          const style = getComputedStyle(node), context = document.createElement('canvas').getContext('2d')
          context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
          const metrics = context.measureText(node.textContent)
          return metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
        }
        const details = [...element.querySelectorAll('.ce-heading, .ce-invitation-line, .ce-weekday, .ce-time, .ce-venue')].map((node) => ({
          text: node.textContent, rect: textBounds(node), size: parseFloat(getComputedStyle(node).fontSize), inkHeight: inkHeight(node),
        }))
        const dateParts = [...element.querySelector('.ce-date time').children].map((node) => ({
          text: node.textContent, rect: node.getBoundingClientRect().toJSON(), size: parseFloat(getComputedStyle(node).fontSize), inkHeight: inkHeight(node),
        }))
        const heading = element.querySelector('.ce-heading'), style = getComputedStyle(heading)
        const timingRange = document.createRange(); timingRange.selectNodeContents(element.querySelector('.ce-time span'))
        return {
          section: element.getBoundingClientRect().toJSON(), canvas: canvas.toJSON(), details, dateParts,
          pageWidth: document.documentElement.scrollWidth,
          preceding: element.previousElementSibling.className, precedingID: element.previousElementSibling.id,
          precedingBottom: element.previousElementSibling.getBoundingClientRect().bottom,
          followingID: element.nextElementSibling.id, followingTop: element.nextElementSibling.getBoundingClientRect().top,
          heading: { size: parseFloat(style.fontSize), font: style.fontFamily, style: style.fontStyle, weight: style.fontWeight, color: style.color,
            loaded: document.fonts.check(`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, heading.textContent) },
          timingLines: [...new Set([...timingRange.getClientRects()].map((rect) => Math.round(rect.top)))].length,
          art: [...element.querySelectorAll('.ce-background img')].map((image) => ({
            rect: image.getBoundingClientRect().toJSON(), naturalRatio: image.naturalWidth / image.naturalHeight, fit: getComputedStyle(image).objectFit,
          })),
        }
      })
      expect(layout.pageWidth).toBe(width)
      expect(layout.section.width).toBeCloseTo(width, 0)
      expect(layout.section.height, 'each invitation should fit one standard phone screen').toBeLessThanOrEqual(height + 3)
      expect(layout.section.height).toBeCloseTo(layout.canvas.height, 0)
      expect(layout.precedingBottom).toBeCloseTo(layout.section.top, 0)
      expect(layout.followingTop).toBeCloseTo(layout.section.bottom, 0)
      if (event.id === 'reception') {
        expect(layout.preceding).toContain('families-section')
        expect(layout.followingID).toBe('wedding')
      } else {
        expect(layout.precedingID).toBe('celebrations')
        expect(layout.followingID).toBe('venue')
      }
      expect(layout.heading.font).toMatch(event.id === 'reception' ? /Cormorant Garamond/i : /Wedding Invitation Script/i)
      expect(layout.heading.weight).toBe(event.id === 'reception' ? '500' : '400')
      expect(layout.heading.style).toBe(event.id === 'reception' ? 'italic' : 'normal')
      expect(layout.heading.loaded).toBe(true)
      expect(layout.heading.size).toBeGreaterThanOrEqual(24)
      expect(layout.heading.color).toBe('rgb(120, 14, 24)')
      expect(layout.timingLines, 'time must stay on one readable line').toBe(1)
      expect(layout.dateParts).toHaveLength(3)
      const dominantDay = layout.dateParts.find((part) => part.text === event.dayNumber)
      expect(dominantDay).toBeTruthy()
      for (const part of layout.dateParts.filter((item) => item !== dominantDay)) expect(dominantDay.size).toBeGreaterThan(part.size * 2.2)
      if (event.id === 'reception') {
        expect(layout.dateParts.map((part) => part.text)).toEqual(['FEBRUARY', '07', '2027'])
        for (let i = 1; i < layout.dateParts.length; i++) expect(layout.dateParts[i].rect.left).toBeGreaterThanOrEqual(layout.dateParts[i - 1].rect.right)
        const centers = layout.dateParts.map((part) => (part.rect.top + part.rect.bottom) / 2)
        expect(Math.max(...centers) - Math.min(...centers)).toBeLessThan(8)
      } else {
        expect(dominantDay.inkHeight, '08 remains the largest actual lettering above the calligraphic heading').toBeGreaterThan(layout.details.find((part) => part.text === event.heading).inkHeight)
        for (const [partIndex, part] of layout.dateParts.entries()) {
          expect((part.rect.left + part.rect.right) / 2).toBeCloseTo((layout.canvas.left + layout.canvas.right) / 2, 0)
          if (partIndex) expect(part.rect.top, `${part.text}: date stack overlap`).toBeGreaterThanOrEqual(layout.dateParts[partIndex - 1].rect.bottom - 2)
        }
        const contentOrder = [
          ...layout.details.filter((part) => part.text === 'We invite you to' || part.text === event.heading || part.text === event.day).sort((a, b) => a.rect.top - b.rect.top),
          ...layout.dateParts,
          ...layout.details.filter((part) => /AM|SSKR/.test(part.text)).sort((a, b) => a.rect.top - b.rect.top),
        ]
        for (let i = 1; i < contentOrder.length; i++) {
          expect(contentOrder[i].rect.top, `${contentOrder[i - 1].text} and ${contentOrder[i].text} must not overlap`).toBeGreaterThanOrEqual(contentOrder[i - 1].rect.bottom - 2)
        }
      }
      for (const detail of [...layout.details, ...layout.dateParts]) {
        expect(detail.rect.left, `${detail.text}: left edge`).toBeGreaterThanOrEqual(layout.canvas.left - 1)
        expect(detail.rect.right, `${detail.text}: right edge`).toBeLessThanOrEqual(layout.canvas.right + 1)
        expect(detail.rect.top, `${detail.text}: upper edge`).toBeGreaterThanOrEqual(layout.section.top)
        expect(detail.rect.bottom, `${detail.text}: lower edge`).toBeLessThanOrEqual(layout.section.bottom)
        if (/AM|PM|SSKR/.test(detail.text)) expect(detail.size, 'timing and venue legibility').toBeGreaterThanOrEqual(12)
      }
      for (const art of layout.art) {
        const ratio = art.rect.width / art.rect.height
        if (Math.abs(ratio - art.naturalRatio) > .02) expect(['contain', 'cover', 'scale-down']).toContain(art.fit)
      }
      await section.screenshot({ path: `artifacts/split-events-${event.id}-${width}x${height}.png` })
    }
  })
}

test('desktop preserves two centered portrait invitations in the exact existing section position', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const sections = await openEvents(page)
  for (const [index, section] of sections.entries()) {
    await showSection(section)
    await artworkLoaded(section)
    await liveDetails(section, events[index])
    const canvas = await section.locator('.ce-canvas').boundingBox()
    expect(canvas.width).toBeLessThanOrEqual(580)
    expect(canvas.height).toBeGreaterThan(canvas.width)
    expect(canvas.x + canvas.width / 2).toBeCloseTo(720, 0)
    await section.screenshot({ path: `artifacts/split-events-${events[index].id}-desktop.png` })
  }
  expect(await page.locator('main > section').evaluateAll((nodes) => nodes.map((node) => node.id || (node.classList.contains('families-section') ? 'families' : null)))).toEqual(['home', 'families', 'celebrations', 'wedding', 'venue', 'save-the-date', 'closing'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440)
})

test('wedding Ganesha remains a separate crisp golden illustration above the live invitation text', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const [, section] = await openEvents(page)
  await showSection(section)
  await artworkLoaded(section)
  const ganesha = section.locator('.ce-ganesha')
  await expect(ganesha).toHaveCount(1)
  await expect(ganesha).toBeVisible()
  await expect(section.locator('.ce-heading')).toHaveText('Our Wedding')
  const image = ganesha.locator('img')
  await expect(image).toHaveAttribute('alt', '')
  const source = await image.getAttribute('src')
  const png = PNG.sync.read(await (await page.request.get(source)).body())
  const alpha = [...png.data].filter((_, index) => index % 4 === 3)
  expect(alpha.filter((value) => value === 0).length, 'the gold artwork has no rectangular baked background').toBeGreaterThan(png.width * png.height * .1)
  expect(alpha.filter((value) => value > 0).length).toBeGreaterThan(png.width * png.height * .05)
  const bounds = await image.boundingBox()
  const invitation = await section.locator('.ce-invitation-line').boundingBox()
  expect(png.width).toBeGreaterThan(bounds.width * 2)
  expect(png.height).toBeGreaterThan(bounds.height * 2)
  expect(bounds.y + bounds.height, 'Ganesha leaves clear space above the invitation line').toBeLessThanOrEqual(invitation.y + 1)
})

test('each invitation independently reveals once on scroll without changing its height', async ({ page }) => {
  // Keep the following invitation below the fold until explicitly scrolled to it.
  await page.setViewportSize({ width: 320, height: 568 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const sections = await openEvents(page)
  await expect(sections[0]).toHaveAttribute('data-reveal-state', 'waiting')
  await expect(sections[1]).toHaveAttribute('data-reveal-state', 'waiting')
  for (const [index, section] of sections.entries()) {
    const before = await section.boundingBox(), started = Date.now()
    await showSection(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'revealing')
    await artworkLoaded(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'complete', { timeout: 4500 })
    expect(Date.now() - started).toBeGreaterThanOrEqual(1200)
    expect(Date.now() - started).toBeLessThan(4000)
    const after = await section.boundingBox()
    expect(after.width).toBeCloseTo(before.width, 0)
    expect(after.height).toBeCloseTo(before.height, 0)
    for (const item of await section.locator('[data-ce-reveal]').all()) {
      await expect(item).toHaveCSS('opacity', '1')
      await expect(item).toHaveCSS('transform', 'none')
    }
    expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running' && !animation.effect?.target?.closest('.ce-petals')).length)).toBe(0)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await showSection(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'complete')
    if (index === 0 && test.info().project.name === 'mobile') await expect(sections[1]).toHaveAttribute('data-reveal-state', 'waiting')
  }
})

test('reduced motion shows both finished invitations without animated petals', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const section of await openEvents(page)) {
    await showSection(section)
    await artworkLoaded(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'complete')
    for (const item of await section.locator('[data-ce-reveal]').all()) {
      await expect(item).toBeVisible()
      await expect(item).toHaveCSS('opacity', '1')
    }
    await expect(section).toHaveAttribute('data-petals', 'off')
    for (const petal of await section.locator('.ce-petal').all()) await expect(petal).toHaveCSS('animation-name', 'none')
    expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
  }
})

test('a few real transparent pink petals drift slowly only while each invitation is visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const section of await openEvents(page)) {
    const layer = section.locator('.ce-petals'), petals = section.locator('.ce-petal')
    await expect(section).toHaveAttribute('data-petals', 'paused')
    await expect(layer).toHaveAttribute('aria-hidden', 'true')
    await expect(layer).toHaveCSS('pointer-events', 'none')
    expect(await petals.count()).toBeGreaterThanOrEqual(3)
    expect(await petals.count()).toBeLessThanOrEqual(6)
    await showSection(section)
    await artworkLoaded(section)
    await expect(section).toHaveAttribute('data-petals', 'running')
    const source = await petals.first().locator('img').getAttribute('src')
    const png = PNG.sync.read(await (await page.request.get(source)).body())
    const alpha = [...png.data].filter((_, index) => index % 4 === 3)
    expect(alpha.filter((value) => value === 0).length).toBeGreaterThan(png.width * png.height * .1)
    expect(alpha.filter((value) => value > 0).length).toBeGreaterThan(png.width * png.height * .05)
    const firstPosition = await petals.first().evaluate((element) => getComputedStyle(element).transform)
    for (const petal of await petals.all()) {
      await expect(petal.locator('img')).toHaveAttribute('alt', '')
      await expect(petal).toHaveCSS('animation-play-state', 'running')
      const style = await petal.evaluate((element) => { const css = getComputedStyle(element); return { width: parseFloat(css.width), duration: parseFloat(css.animationDuration) } })
      expect(style.width).toBeGreaterThanOrEqual(6)
      expect(style.width).toBeLessThanOrEqual(14)
      expect(style.duration).toBeGreaterThanOrEqual(9)
      expect(style.duration).toBeLessThanOrEqual(22)
    }
    await expect.poll(() => petals.first().evaluate((element) => getComputedStyle(element).transform)).not.toBe(firstPosition)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect(section).toHaveAttribute('data-petals', 'paused')
  }
})

test('both event entrances wait for the precise Cormorant serif faces to load', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  let releaseFont, heldFont = false
  const fontGate = new Promise((resolve) => { releaseFont = resolve })
  await page.route(/cormorant-garamond-latin-500-(normal|italic)[^/]*\.woff2/i, async (route) => {
    if (route.request().resourceType() !== 'font') return route.continue()
    heldFont = true
    await fontGate
    await route.continue()
  })
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await skipIntro(page, { waitForCrossfade: false })
    const section = page.locator('#celebrations.celebrations-invitation')
    await expect(section).toBeAttached()
    await showSection(section)
    await expect.poll(() => heldFont).toBe(true)
    await expect(section).toHaveAttribute('data-reveal-state', 'waiting')
    await expect(section.locator('.ce-reception-heading')).toHaveCSS('opacity', '0')
    releaseFont()
    await expect(section).toHaveAttribute('data-fonts-ready', 'true')
    await expect(section).toHaveAttribute('data-reveal-state', 'revealing')
    await expect(section).toHaveAttribute('data-reveal-state', 'complete', { timeout: 4500 })
    const ceremony = page.locator('#wedding')
    await showSection(ceremony)
    await expect(ceremony).toHaveAttribute('data-fonts-ready', 'true')
    await expect(ceremony).toHaveAttribute('data-reveal-state', 'complete', { timeout: 4500 })
  } finally { releaseFont() }
})

test('both redesigned dates still download the original exact event calendar times', async ({ page }) => {
  const sections = await openEvents(page)
  for (const [index, [id, start, end]] of [['reception', '20270207T123000Z', '20270207T153000Z'], ['wedding', '20270208T003000Z', '20270208T013000Z']].entries()) {
    await showSection(sections[index])
    const button = sections[index].locator('button.event-calendar')
    await expect(button).toBeEnabled()
    const downloadPromise = page.waitForEvent('download')
    await button.click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe(`${id}.ics`)
    const content = await readFile(await download.path(), 'utf8')
    expect(content).toContain(`DTSTART:${start}\r\n`)
    expect(content).toContain(`DTEND:${end}\r\n`)
  }
})

test('the separate common venue retains the only QR and its scannable map destination', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const section of await openEvents(page)) await expect(section.locator('.venue-qr')).toHaveCount(0)
  const venue = page.locator('#venue')
  await expect(venue.locator('.ve-name')).toHaveText('SSKR Thirumana Mahal')
  expect(await venue.locator('.ve-address').innerText()).toBe(wedding.venue.addressLines.join('\n'))
  const link = page.getByRole('link', { name: /Scan or Tap for Directions.*Google Maps/i })
  await expect(link).toHaveCount(1)
  await link.scrollIntoViewIfNeeded()
  await expect(link).toHaveAttribute('href', wedding.venue.mapsUrl)
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', /noopener/)
  const png = PNG.sync.read(await link.locator('.venue-qr-code').screenshot({ animations: 'disabled', scale: 'css' }))
  const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height, { inversionAttempts: 'dontInvert' })
  expect(decoded).not.toBeNull()
  expect(decoded.data).toBe(wedding.venue.mapsUrl)
  await page.context().route('https://www.google.com/maps/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Venue location</title>' }))
  const popupPromise = page.waitForEvent('popup')
  await link.click()
  const popup = await popupPromise
  await expect(popup).toHaveURL(wedding.venue.mapsUrl)
  await popup.close()
})

test('both new event invitations have no serious accessibility violations', async ({ page }) => {
  for (const section of await openEvents(page)) {
    await showSection(section)
    await artworkLoaded(section)
  }
  const report = await new AxeBuilder({ page }).include('.celebrations-invitation').analyze()
  expect(report.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact)).map((violation) => ({
    id: violation.id, targets: violation.nodes.map((node) => node.target),
  }))).toEqual([])
})
