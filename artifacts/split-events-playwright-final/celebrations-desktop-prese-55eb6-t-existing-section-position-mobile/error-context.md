# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: celebrations.spec.js >> desktop preserves two centered portrait invitations in the exact existing section position
- Location: tests\e2e\celebrations.spec.js:145:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5173/
Call log:
  - navigating to "http://127.0.0.1:5173/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: 127.0.0.1
      - text: refused to connect.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy and the firewall" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
    - generic [ref=e16]: ERR_CONNECTION_REFUSED
  - generic [ref=e17]:
    - button "Reload" [ref=e19] [cursor=pointer]
    - button "Details" [ref=e20] [cursor=pointer]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test'
  2   | import { PNG } from 'pngjs'
  3   | import jsQR from 'jsqr'
  4   | import AxeBuilder from '@axe-core/playwright'
  5   | import { readFile } from 'node:fs/promises'
  6   | import { wedding, events as configuredEvents } from '../../src/config/wedding.js'
  7   | import { skipIntro } from './invitation-setup'
  8   | 
  9   | const phoneSizes = [[320, 568], [360, 640], [375, 667], [390, 844], [430, 932]]
  10  | const events = [
  11  |   { id: 'reception', selector: '#celebrations', heading: 'Our Reception', day: 'SUNDAY', date: /FEBRUARY\s*07\s*2027/, dayNumber: '07', dateTime: '2027-02-07', source: 'reception-reference-clean.webp' },
  12  |   { id: 'wedding', selector: '#wedding', heading: 'OUR WEDDING', day: 'MONDAY', date: /08\s*FEBRUARY\s*2027/, dayNumber: '08', dateTime: '2027-02-08', source: 'wedding-reference-clean.webp' },
  13  | ]
  14  | 
  15  | async function openEvents(page) {
> 16  |   await page.goto('/')
      |              ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:5173/
  17  |   await skipIntro(page)
  18  |   await expect(page.locator('.celebrations-invitation')).toHaveCount(2)
  19  |   await page.evaluate(() => document.fonts.ready)
  20  |   return events.map((event) => page.locator(`${event.selector}.celebrations-invitation`))
  21  | }
  22  | 
  23  | async function showSection(section) {
  24  |   await section.evaluate((element) => window.scrollTo({ top: scrollY + element.getBoundingClientRect().top, behavior: 'instant' }))
  25  | }
  26  | 
  27  | async function artworkLoaded(section) {
  28  |   for (const image of await section.locator('.ce-background img').all()) {
  29  |     await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true)
  30  |     await image.evaluate((element) => element.decode())
  31  |   }
  32  |   await section.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  33  | }
  34  | 
  35  | async function liveDetails(section, event) {
  36  |   const configured = configuredEvents.find((item) => item.id === event.id)
  37  |   await expect(section).toHaveClass(new RegExp(`ce-${event.id}-page`))
  38  |   await expect(section.getByRole('heading', { name: event.heading, exact: true })).toHaveCount(1)
  39  |   await expect(section.locator('.ce-weekday')).toHaveText(event.day)
  40  |   await expect(section.locator('.ce-date')).toHaveText(event.date)
  41  |   await expect(section.locator('.ce-date time')).toHaveAttribute('datetime', event.dateTime)
  42  |   await expect(section.locator('.ce-time')).toHaveText(`${configured.timeLabel} IST`)
  43  |   await expect(section.locator('.ce-time svg')).toHaveCount(1)
  44  |   await expect(section.locator('button.event-calendar')).toHaveAccessibleName(/Add .* to calendar/)
  45  |   await expect(section.locator('.ce-venue')).toHaveText(/SSKR THIRUMANA MAHAL\s*OMALUR/)
  46  |   await expect(section.locator('.ce-venue svg')).toHaveCount(1)
  47  |   await expect(section.locator('.event-card, .ce-date-frame, .venue-qr, iframe, a')).toHaveCount(0)
  48  |   await expect(section).not.toContainText('Velagoundan')
  49  |   await expect(section.locator('.ce-background img').first()).toHaveAttribute('src', `/images/celebrations/${event.source}`)
  50  |   if (event.id === 'wedding') {
  51  |     await expect(section.locator('.ce-invitation-line')).toHaveText('We invite you to')
  52  |     await expect(section.locator('.ce-wedding-day')).toHaveText('08')
  53  |     await expect(section.locator('.ce-wedding-month')).toHaveText('FEBRUARY')
  54  |     await expect(section.locator('.ce-wedding-year')).toHaveText('2027')
  55  |   }
  56  | }
  57  | 
  58  | for (const [width, height] of phoneSizes) {
  59  |   test(`both separate event invitations fit a phone screen at ${width} by ${height}`, async ({ page }) => {
  60  |     await page.setViewportSize({ width, height })
  61  |     const sections = await openEvents(page)
  62  |     for (const [index, section] of sections.entries()) {
  63  |       const event = events[index]
  64  |       await showSection(section)
  65  |       await artworkLoaded(section)
  66  |       await expect(section).toHaveAttribute('data-reveal-state', 'complete')
  67  |       await liveDetails(section, event)
  68  |       const layout = await section.evaluate((element) => {
  69  |         const canvas = element.querySelector('.ce-canvas').getBoundingClientRect()
  70  |         const textBounds = (node) => { const range = document.createRange(); range.selectNodeContents(node); return range.getBoundingClientRect().toJSON() }
  71  |         const details = [...element.querySelectorAll('.ce-heading, .ce-invitation-line, .ce-weekday, .ce-time, .ce-venue')].map((node) => ({
  72  |           text: node.textContent, rect: textBounds(node), size: parseFloat(getComputedStyle(node).fontSize),
  73  |         }))
  74  |         const dateParts = [...element.querySelector('.ce-date time').children].map((node) => ({
  75  |           text: node.textContent, rect: node.getBoundingClientRect().toJSON(), size: parseFloat(getComputedStyle(node).fontSize),
  76  |         }))
  77  |         const heading = element.querySelector('.ce-heading'), style = getComputedStyle(heading)
  78  |         const timingRange = document.createRange(); timingRange.selectNodeContents(element.querySelector('.ce-time span'))
  79  |         return {
  80  |           section: element.getBoundingClientRect().toJSON(), canvas: canvas.toJSON(), details, dateParts,
  81  |           pageWidth: document.documentElement.scrollWidth,
  82  |           preceding: element.previousElementSibling.className, precedingID: element.previousElementSibling.id,
  83  |           precedingBottom: element.previousElementSibling.getBoundingClientRect().bottom,
  84  |           followingID: element.nextElementSibling.id, followingTop: element.nextElementSibling.getBoundingClientRect().top,
  85  |           heading: { size: parseFloat(style.fontSize), font: style.fontFamily, style: style.fontStyle, weight: style.fontWeight, color: style.color,
  86  |             loaded: document.fonts.check(`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, heading.textContent) },
  87  |           timingLines: [...new Set([...timingRange.getClientRects()].map((rect) => Math.round(rect.top)))].length,
  88  |           art: [...element.querySelectorAll('.ce-background img')].map((image) => ({
  89  |             rect: image.getBoundingClientRect().toJSON(), naturalRatio: image.naturalWidth / image.naturalHeight, fit: getComputedStyle(image).objectFit,
  90  |           })),
  91  |         }
  92  |       })
  93  |       expect(layout.pageWidth).toBe(width)
  94  |       expect(layout.section.width).toBeCloseTo(width, 0)
  95  |       expect(layout.section.height, 'each invitation should fit one standard phone screen').toBeLessThanOrEqual(height + 3)
  96  |       expect(layout.section.height).toBeCloseTo(layout.canvas.height, 0)
  97  |       expect(layout.precedingBottom).toBeCloseTo(layout.section.top, 0)
  98  |       expect(layout.followingTop).toBeCloseTo(layout.section.bottom, 0)
  99  |       if (event.id === 'reception') {
  100 |         expect(layout.preceding).toContain('families-section')
  101 |         expect(layout.followingID).toBe('wedding')
  102 |       } else {
  103 |         expect(layout.precedingID).toBe('celebrations')
  104 |         expect(layout.followingID).toBe('venue')
  105 |       }
  106 |       expect(layout.heading.font).toMatch(/Cormorant Garamond/i)
  107 |       expect(layout.heading.weight).toBe('500')
  108 |       expect(layout.heading.style).toBe(event.id === 'reception' ? 'italic' : 'normal')
  109 |       expect(layout.heading.loaded).toBe(true)
  110 |       expect(layout.heading.size).toBeGreaterThanOrEqual(24)
  111 |       expect(layout.heading.color).toBe('rgb(120, 14, 24)')
  112 |       expect(layout.timingLines, 'time must stay on one readable line').toBe(1)
  113 |       expect(layout.dateParts).toHaveLength(3)
  114 |       const dominantDay = layout.dateParts.find((part) => part.text === event.dayNumber)
  115 |       expect(dominantDay).toBeTruthy()
  116 |       for (const part of layout.dateParts.filter((item) => item !== dominantDay)) expect(dominantDay.size).toBeGreaterThan(part.size * 2.2)
```