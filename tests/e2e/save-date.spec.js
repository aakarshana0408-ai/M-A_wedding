import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { wedding } from '../../src/config/wedding.js'
import { skipIntro } from './invitation-setup'

const phones = [[320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932]]
const target = new Date(wedding.date).getTime()
const order = ['oh-hero', 'families-section', 'celebrations-section', 'celebrations-section', 'venue-section', 'save-date-section', 'closing-section']

async function openSaveDate(page) {
  await page.goto('/')
  await skipIntro(page)
  const section = page.locator('#save-the-date.save-date-section')
  await expect(section).toBeAttached()
  await page.evaluate(() => document.fonts.ready)
  return section
}

async function showSection(section) {
  await section.evaluate(async (node) => {
    window.scrollTo({ top: scrollY + node.getBoundingClientRect().top, behavior: 'instant' })
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

async function artworkLoaded(section) {
  const image = section.locator('.sd-artwork img')
  await expect(image).toHaveCount(1)
  await expect.poll(() => image.evaluate((node) => node.complete && node.naturalWidth > 0)).toBe(true)
  await image.evaluate((node) => node.decode())
  await section.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

const calendarCells = (section) => section.locator('.sd-calendar tbody td, .sd-calendar [role="cell"], .sd-calendar [role="gridcell"]')

for (const [width, height] of phones) {
  test(`Save the Date fits a compact readable composition at ${width} by ${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height })
    await page.clock.setFixedTime(new Date(target - 86400000))
    const section = await openSaveDate(page)
    await showSection(section)
    await artworkLoaded(section)
    await expect(section).toHaveAttribute('data-reveal-state', 'complete')
    await expect(section.locator('.sd-heading')).toHaveText('Save the Date')
    await expect(section.locator('.sd-month')).toHaveText('February 2027')
    await expect(section.getByText('Join us', { exact: true })).toHaveCount(0)
    await expect(section.locator('.sd-calendar-divider')).toHaveAttribute('aria-hidden', 'true')
    await expect(section.locator('.sd-value')).toHaveText(['01', '00', '00', '00'])
    await expect(section.locator('.sd-label')).toHaveText(['Days', 'Hours', 'Minutes', 'Seconds'])
    const layout = await section.evaluate((node) => {
      const canvas = node.querySelector('.sd-canvas').getBoundingClientRect()
      const image = node.querySelector('.sd-artwork img')
      const heading = node.querySelector('.sd-heading')
      const range = document.createRange()
      range.selectNodeContents(heading)
      const rectOf = (element) => element.getBoundingClientRect().toJSON()
      return {
        rect: rectOf(node), canvas: canvas.toJSON(), pageWidth: document.documentElement.scrollWidth,
        preceding: { id: node.previousElementSibling.id, bottom: node.previousElementSibling.getBoundingClientRect().bottom },
        following: { className: node.nextElementSibling.className, top: node.nextElementSibling.getBoundingClientRect().top },
        items: ['.sd-artwork', '.sd-heading', '.sd-month', '.sd-calendar', '.sd-calendar-divider', '.sd-countdown'].map((selector) => ({ selector, rect: rectOf(node.querySelector(selector)) })),
        headingLines: range.getClientRects().length,
        artwork: { rect: rectOf(image), ratio: image.naturalWidth / image.naturalHeight, fit: getComputedStyle(image).objectFit },
        strip: rectOf(node.querySelector('.sd-countdown')),
        units: [...node.querySelectorAll('.sd-value')].map((value) => ({ rect: rectOf(value.parentElement), value: rectOf(value), size: parseFloat(getComputedStyle(value).fontSize) })),
        labels: [...node.querySelectorAll('.sd-label')].map((label) => ({ rect: rectOf(label), size: parseFloat(getComputedStyle(label).fontSize) })),
      }
    })
    expect(layout.pageWidth).toBe(width)
    expect(layout.rect.width).toBeCloseTo(width, 0)
    if (width === 390) {
      expect(layout.rect.height).toBeGreaterThanOrEqual(470)
      expect(layout.rect.height).toBeLessThanOrEqual(600)
      const art = layout.items.find((item) => item.selector === '.sd-artwork')
      expect(art.rect.height / layout.rect.height).toBeGreaterThanOrEqual(.18)
      expect(art.rect.height / layout.rect.height).toBeLessThanOrEqual(.28)
    }
    expect(layout.rect.height).toBeLessThan(700)
    expect(layout.preceding.id).toBe('venue')
    expect(layout.preceding.bottom).toBeCloseTo(layout.rect.top, 0)
    expect(layout.following.className).toContain('closing-section')
    expect(layout.following.top).toBeCloseTo(layout.rect.bottom, 0)
    expect(layout.headingLines).toBe(1)
    let precedingBottom = layout.rect.top
    for (const item of layout.items) {
      expect(item.rect.top, `${item.selector} overlaps the preceding content`).toBeGreaterThanOrEqual(precedingBottom - 1)
      expect(item.rect.left, `${item.selector} left edge`).toBeGreaterThanOrEqual(layout.canvas.left - 1)
      expect(item.rect.right, `${item.selector} right edge`).toBeLessThanOrEqual(layout.canvas.right + 1)
      expect(item.rect.bottom, `${item.selector} lower edge`).toBeLessThanOrEqual(layout.rect.bottom)
      precedingBottom = item.rect.bottom
    }
    const renderedRatio = layout.artwork.rect.width / layout.artwork.rect.height
    if (Math.abs(renderedRatio - layout.artwork.ratio) > .02) expect(['contain', 'cover', 'scale-down']).toContain(layout.artwork.fit)
    expect(layout.strip.width / layout.canvas.width).toBeGreaterThanOrEqual(.83)
    expect(layout.strip.width / layout.canvas.width).toBeLessThanOrEqual(.92)
    for (const [index, unit] of layout.units.entries()) {
      expect(unit.rect.top).toBeCloseTo(layout.units[0].rect.top, 0)
      expect(unit.rect.width).toBeCloseTo(layout.units[0].rect.width, 0)
      expect(unit.size).toBeGreaterThanOrEqual(24)
      expect(layout.labels[index].size).toBeGreaterThanOrEqual(10)
      if (index) expect(unit.rect.left).toBeGreaterThanOrEqual(layout.units[index - 1].rect.right - 1)
      for (const text of [unit.value, layout.labels[index].rect]) {
        expect(text.left).toBeGreaterThanOrEqual(unit.rect.left - 1)
        expect(text.right).toBeLessThanOrEqual(unit.rect.right + 1)
        expect(text.top).toBeGreaterThanOrEqual(unit.rect.top - 1)
        expect(text.bottom).toBeLessThanOrEqual(unit.rect.bottom + 1)
      }
    }
    await section.screenshot({ path: info.outputPath(`save-date-${width}x${height}.png`) })
    if (width === 390) {
      await page.setViewportSize({ width, height: 640 })
      await showSection(section)
      expect((await section.boundingBox()).height, 'the stationery should follow content rather than viewport height').toBeCloseTo(layout.rect.height, 0)
    }
  })
}

test('February 2027 is a real Sunday-first seven-column calendar with the correct live dates', async ({ page }) => {
  const section = await openSaveDate(page)
  await showSection(section)
  const headers = section.locator('.sd-calendar th, .sd-calendar [role="columnheader"]')
  await expect(headers).toHaveCount(7)
  for (const [index, weekday] of [/sun/i, /mon/i, /tue/i, /wed/i, /thu/i, /fri/i, /sat/i].entries()) await expect(headers.nth(index)).toHaveAccessibleName(weekday)
  const cells = calendarCells(section)
  await expect(cells).toHaveCount(35)
  await expect(cells).toHaveText(['', ...Array.from({ length: 28 }, (_, i) => String(i + 1)), ...Array(6).fill('')])
  const geometry = await section.locator('.sd-calendar').evaluate((calendar) => {
    const headers = [...calendar.querySelectorAll('th, [role="columnheader"]')]
    const cells = [...calendar.querySelectorAll('tbody td, [role="cell"], [role="gridcell"]')]
    return {
      headers: headers.map((node) => node.getBoundingClientRect().toJSON()),
      cells: cells.map((node) => ({ rect: node.getBoundingClientRect().toJSON(), size: parseFloat(getComputedStyle(node).fontSize) })),
      usesGrid: [calendar, ...calendar.querySelectorAll('tr, [role="row"]')].some((node) => getComputedStyle(node).display === 'grid'),
    }
  })
  expect(geometry.usesGrid).toBe(true)
  for (const [index, cell] of geometry.cells.entries()) {
    const column = index % 7
    expect(cell.rect.left).toBeCloseTo(geometry.headers[column].left, 0)
    expect(cell.rect.width).toBeCloseTo(geometry.headers[column].width, 0)
    expect(cell.rect.top).toBeCloseTo(geometry.cells[Math.floor(index / 7) * 7].rect.top, 0)
    if (index > 0 && index <= 28) expect(cell.size).toBeGreaterThanOrEqual(13)
  }
  await expect(cells.nth(7)).toHaveText('7')
  await expect(cells.nth(7).locator('.sd-wedding-day .sd-heart')).toHaveCount(1)
  await expect(cells.nth(7).getByRole('button')).toHaveCount(0)
  await expect(cells.nth(8).locator('button.sd-wedding-day')).toHaveText('8')
  await expect(cells.nth(8).locator('.sd-wedding-day .sd-heart')).toHaveCount(1)
  const hearts = await section.locator('.sd-wedding-day').evaluateAll((nodes) => nodes.map((node) => {
    const rect = node.getBoundingClientRect()
    const number = node.querySelector('.sd-day')
    const cell = node.closest('td').getBoundingClientRect()
    const numberRect = number.getBoundingClientRect()
    return {
      day: number.textContent, width: rect.width, height: rect.height, top: rect.top,
      colour: getComputedStyle(number).color,
      centred: Math.abs((rect.left + rect.right - cell.left - cell.right) / 2) < 1,
      numberInside: numberRect.left >= rect.left && numberRect.right <= rect.right && numberRect.top >= rect.top && numberRect.bottom <= rect.bottom,
    }
  }))
  expect(hearts.map(({ day }) => day)).toEqual(['7', '8'])
  expect(hearts[0].width).toBeCloseTo(hearts[1].width, 1)
  expect(hearts[0].height).toBeCloseTo(hearts[1].height, 1)
  expect(hearts[0].top).toBeCloseTo(hearts[1].top, 1)
  for (const heart of hearts) {
    expect(heart.colour).toBe('rgb(255, 248, 236)')
    expect(heart.centred).toBe(true)
    expect(heart.numberInside).toBe(true)
  }
  await expect(section.locator('.sd-calendar button')).toHaveCount(1)
})

test('the highlighted February 8 heart downloads the correct wedding calendar from touch and keyboard', async ({ page }) => {
  const section = await openSaveDate(page)
  await showSection(section)
  const heart = section.locator('button.sd-wedding-day')
  await expect(heart).toHaveAccessibleName(/8/)
  await expect(heart).toHaveAccessibleName(/calendar/i)
  for (const method of ['click', 'keyboard']) {
    const downloadPromise = page.waitForEvent('download')
    if (method === 'click') await heart.click()
    else { await heart.focus(); await expect(heart).toBeFocused(); await page.keyboard.press('Enter') }
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe('wedding.ics')
    const data = (await readFile(await download.path(), 'utf8')).replace(/\r\n[ \t]/g, '')
    expect(data).toContain('BEGIN:VCALENDAR\r\n')
    expect(data).toContain('SUMMARY:Murali krishnan & Archana — Wedding\r\n')
    expect(data).toContain('DTSTART:20270208T003000Z\r\n')
    expect(data).toContain('DTEND:20270208T013000Z\r\n')
    expect(data).toContain('LOCATION:SSKR Thirumana Mahal\\, Velagoundan Pudhur\\, Omalur\\, Omalur–Tharamangalam Main Road\\, Salem\\, Tamil Nadu.\r\n')
    expect(data).toContain('END:VCALENDAR\r\n')
  }
})

test('the Save the Date countdown ticks through the IST day rollover and stays at zero after the wedding instant', async ({ page }) => {
  await page.clock.install({ time: new Date(target - 86400000 - 15000) })
  const section = await openSaveDate(page)
  async function values(expected) {
    await expect(section.locator('.sd-value')).toHaveText(expected)
  }
  await page.clock.pauseAt(new Date(target - 86400000))
  await values(['01', '00', '00', '00'])
  await page.clock.runFor(1000)
  await values(['00', '23', '59', '59'])
  await page.clock.runFor(1000)
  await values(['00', '23', '59', '58'])
  await page.clock.pauseAt(new Date(target - 1000))
  await values(['00', '00', '00', '01'])
  await page.clock.runFor(1000)
  await values(['00', '00', '00', '00'])
  await page.clock.runFor(65000)
  await values(['00', '00', '00', '00'])
  await expect(section.getByRole('timer')).toHaveAttribute('aria-live', 'off')
})

test('desktop centers the stationery between Venue and the final Closing section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const section = await openSaveDate(page)
  await showSection(section)
  await artworkLoaded(section)
  const layout = await section.evaluate((node) => ({
    canvas: node.querySelector('.sd-canvas').getBoundingClientRect().toJSON(),
    order: [...document.querySelectorAll('main > section')].map((node) => [...node.classList].find((name) => ['oh-hero', 'families-section', 'celebrations-section', 'celebrations-section', 'venue-section', 'save-date-section', 'closing-section'].includes(name))),
    width: document.documentElement.scrollWidth,
  }))
  expect(layout.order).toEqual(order)
  expect(layout.width).toBe(1440)
  expect(layout.canvas.width).toBeLessThanOrEqual(680)
  expect((layout.canvas.left + layout.canvas.right) / 2).toBeCloseTo(720, 0)
})

test('the coordinated reveal completes once in about two seconds without moving the calendar or countdown', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.clock.setFixedTime(new Date(target - 86400000))
  const section = await openSaveDate(page)
  await expect(section).toHaveAttribute('data-reveal-state', 'waiting')
  const before = await section.boundingBox()
  const started = Date.now()
  await showSection(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'revealing')
  await artworkLoaded(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete', { timeout: 4000 })
  expect(Date.now() - started).toBeGreaterThanOrEqual(1400)
  expect(Date.now() - started).toBeLessThan(3500)
  const after = await section.boundingBox()
  expect(after.width).toBeCloseTo(before.width, 0)
  expect(after.height).toBeCloseTo(before.height, 0)
  for (const item of await section.locator('.sd-artwork, .sd-heading, .sd-month, .sd-wedding-day, .sd-calendar-divider, .sd-countdown').all()) {
    await expect(item).toHaveCSS('opacity', '1')
    await expect(item).toHaveCSS('transform', 'none')
  }
  expect(await section.evaluate((node) => node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await showSection(section)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
})

test('reduced motion immediately shows the finished calendar, heart and countdown without continuous animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const section = await openSaveDate(page)
  await expect(section).toHaveAttribute('data-reveal-state', 'complete')
  await showSection(section)
  await artworkLoaded(section)
  for (const item of await section.locator('.sd-artwork, .sd-heading, .sd-month, .sd-wedding-day, .sd-calendar-divider, .sd-countdown').all()) {
    await expect(item).toBeVisible()
    await expect(item).toHaveCSS('opacity', '1')
  }
  expect(await section.evaluate((node) => node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
})
