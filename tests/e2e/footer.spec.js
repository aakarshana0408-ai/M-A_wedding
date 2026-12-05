import { test, expect } from '@playwright/test'
import { skipIntro } from './invitation-setup'

const phoneSizes = [[320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932]]
const previousHeights = { 320: 160.09375, 360: 169.1875, 375: 172.71875, 390: 176.8125, 412: 184.359375, 430: 191.5625, 1440: 302.796875 }
const title = 'Murali krishnan & Archana — Wedding Invitation'
const invitationUrl = 'https://murali-archana.vercel.app/'
const invitationMessage = `Together with our families, we warmly invite you to celebrate the wedding of Murali krishnan & Archana.

Reception: 07 February 2027
6:00 PM – 9:00 PM IST

Wedding: 08 February 2027
6:00 AM – 7:00 AM IST

Venue: SSKR Thirumana Mahal, Omalur, Salem, Tamil Nadu.

Your presence and blessings would make our celebration even more special.`
const invitationText = `${invitationMessage}\n\n${invitationUrl}`
const overlaps = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1

async function openFooter(page, path = '/') {
  await page.goto(path)
  await skipIntro(page)
  await page.evaluate(() => document.fonts.ready)
  const footer = page.locator('#footer.site-footer.invitation-footer')
  await expect(footer).toHaveCount(1)
  return footer
}

async function showFooter(footer) {
  await footer.evaluate(async (element) => {
    window.scrollTo({ top: scrollY + element.getBoundingClientRect().top, behavior: 'instant' })
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

async function share(page, footer) {
  await showFooter(footer)
  const button = footer.getByRole('button', { name: 'Share invitation', exact: true })
  if (test.info().project.name === 'mobile') await button.tap()
  else await button.click()
}

for (const [width, height] of phoneSizes) {
  test(`footer stays compact, horizontal, and clear of music controls at ${width} by ${height}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'Six actual touch-phone sizes are covered by the mobile project.')
    await page.setViewportSize({ width, height })
    const footer = await openFooter(page)
    await showFooter(footer)
    const layout = await footer.evaluate((element) => {
      const box = (node) => node.getBoundingClientRect().toJSON()
      const initials = element.querySelector('.ft-initials')
      const date = element.querySelector('.ft-date')
      const text = [initials, date, element.querySelector('button')].map((node) => {
        const range = document.createRange(); range.selectNodeContents(node)
        return { rect: box(node), lines: [...range.getClientRects()].filter((rect) => rect.width > 0).map((rect) => rect.toJSON()), style: { fontFamily: getComputedStyle(node).fontFamily, fontSize: parseFloat(getComputedStyle(node).fontSize) } }
      })
      return { footer: box(element), closing: box(document.querySelector('#closing')), width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        background: getComputedStyle(element).backgroundColor, image: getComputedStyle(element).backgroundImage,
        text, button: box(element.querySelector('button')), music: box(document.querySelector('.music-control')) }
    })
    expect(layout.footer.width).toBeCloseTo(width, 0)
    expect(layout.scrollWidth).toBe(width)
    expect(layout.footer.top).toBeCloseTo(layout.closing.bottom, 0)
    expect(layout.background).toBe('rgb(80, 7, 25)')
    expect(layout.image).toBe('none')
    expect(layout.footer.height / previousHeights[width], 'the footer should lose about 35–40% of its original height').toBeGreaterThanOrEqual(.58)
    expect(layout.footer.height / previousHeights[width]).toBeLessThanOrEqual(.68)
    if (width === 390) {
      expect(layout.footer.height / previousHeights[width]).toBeGreaterThanOrEqual(.60)
      expect(layout.footer.height / previousHeights[width]).toBeLessThanOrEqual(.65)
    }
    const [initials, date, button] = layout.text
    expect(initials.rect.right).toBeLessThan(date.rect.left)
    expect(Math.abs((initials.rect.top + initials.rect.bottom) / 2 - (date.rect.top + date.rect.bottom) / 2)).toBeLessThan(30)
    expect(initials.style.fontFamily).toContain('Cormorant Garamond')
    for (const text of [initials, date, button]) {
      for (const line of text.lines) {
        expect(line.left).toBeGreaterThanOrEqual(layout.footer.left)
        expect(line.right).toBeLessThanOrEqual(layout.footer.right)
        expect(line.top).toBeGreaterThanOrEqual(layout.footer.top)
        expect(line.bottom).toBeLessThanOrEqual(layout.footer.bottom)
      }
    }
    expect(new Set(date.lines.map((line) => Math.round(line.top))).size, 'the date must stay on one visual line').toBe(1)
    expect(layout.button.height).toBeGreaterThanOrEqual(44)
    expect(button.style.fontSize).toBeGreaterThanOrEqual(15)
    expect(button.style.fontSize).toBeLessThanOrEqual(17)
    expect(layout.button.width).toBeLessThan(185)
    expect(layout.button.width).toBeLessThan(width * .58)
    expect(layout.button.x + layout.button.width / 2).toBeCloseTo(width / 2, 0)
    expect(overlaps(layout.button, layout.music), 'the floating music control must not cover the share target').toBe(false)
    expect(overlaps(initials.rect, layout.music), 'the floating music control must not cover the initials').toBe(false)
    expect(overlaps(date.rect, layout.music), 'the floating music control must not cover the date').toBe(false)
    await footer.screenshot({ path: info.outputPath(`footer-${width}x${height}.png`) })
    if (width === 390) {
      await page.setViewportSize({ width, height: 640 })
      await showFooter(footer)
      expect((await footer.boundingBox()).height, 'footer height must not follow viewport height').toBeCloseTo(layout.footer.height, 0)
    }
  })
}

test('the desktop footer preserves its solid maroon strip at a reduced height and content-sized share target', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'The desktop project covers the wide layout.')
  const footer = await openFooter(page)
  await showFooter(footer)
  const result = await footer.evaluate((element) => {
    const button = element.querySelector('.ft-share')
    const divider = element.querySelector('.ft-divider')
    return { height: element.getBoundingClientRect().height, width: element.getBoundingClientRect().width,
      button: button.getBoundingClientRect().toJSON(), divider: divider.getBoundingClientRect().toJSON(),
      background: getComputedStyle(element).backgroundColor, image: getComputedStyle(element).backgroundImage,
      scrollWidth: document.documentElement.scrollWidth, viewport: innerWidth }
  })
  expect(result.height / previousHeights[1440]).toBeGreaterThanOrEqual(.60)
  expect(result.height / previousHeights[1440]).toBeLessThanOrEqual(.65)
  expect(result.width).toBe(result.viewport)
  expect(result.scrollWidth).toBe(result.viewport)
  expect(result.background).toBe('rgb(80, 7, 25)')
  expect(result.image).toBe('none')
  expect(result.button.width).toBeLessThan(250)
  expect(result.button.height).toBeGreaterThanOrEqual(44)
  expect(result.divider.width).toBeLessThan(400)
  await footer.screenshot({ path: info.outputPath('footer-desktop.png') })
})

test('one footer follows the unchanged closing and contains only the approved content', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const footer = await openFooter(page)
  await showFooter(footer)
  await expect(page.locator('footer')).toHaveCount(1)
  await expect(page.locator('main > section')).toHaveCount(7)
  expect(await page.locator('main > section').last().getAttribute('id')).toBe('closing')
  await expect(page.locator('#closing .cl-main-line')).toHaveText('Come for the celebration.')
  expect((await footer.innerText()).replace(/\s+/g, ' ').trim()).toMatch(/^M & A 08 FEBRUARY 2027 Made with love\.\s*\u2665?\s*Share invitation$/)
  await expect(footer.locator('img, canvas, video, .petal, .falling-petals')).toHaveCount(0)
  await expect(footer.locator('.ft-separator svg')).toHaveCount(1)
  await expect(footer.locator('.ft-divider svg')).toHaveCount(1)
  await expect(footer.getByRole('button', { name: 'Share invitation', exact: true })).toHaveCount(1)
  await expect(page.locator('.music-control')).toBeVisible()
  const geometry = await footer.evaluate((element) => ({ width: element.getBoundingClientRect().width, viewport: innerWidth, previousBottom: document.querySelector('#closing').getBoundingClientRect().bottom, top: element.getBoundingClientRect().top }))
  expect(geometry.width).toBeCloseTo(geometry.viewport, 0)
  expect(geometry.top).toBeCloseTo(geometry.previousBottom, 0)
  expect(errors).toEqual([])
})

test('native sharing sends the exact invitation message and one canonical URL to mobile share targets', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: async (payload) => { window.sharedInvitation = payload } })
  })
  const footer = await openFooter(page, '/?guest=family#footer')
  await share(page, footer)
  await expect.poll(() => page.evaluate(() => window.sharedInvitation)).toEqual({ title, text: invitationMessage, url: invitationUrl })
  const payload = await page.evaluate(() => window.sharedInvitation)
  expect(`${payload.text}\n\n${payload.url}`.match(/https:\/\/murali-archana\.vercel\.app\//g)).toHaveLength(1)
  expect(payload.text).not.toContain('localhost')
  expect(payload.text).not.toContain('guest=family')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('unsupported native sharing copies the exact WhatsApp-ready message and canonical URL and announces success', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined })
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copiedInvitation = text } } })
  })
  const footer = await openFooter(page, '/?guest=friends#footer')
  await share(page, footer)
  await expect.poll(() => page.evaluate(() => window.copiedInvitation)).toBe(invitationText)
  await expect(page.getByRole('status')).toContainText('Invitation link copied')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('cancelled native sharing stays silent and does not copy', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: async () => { throw new DOMException('Cancelled', 'AbortError') } })
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { window.invitationCopied = true } } })
  })
  const footer = await openFooter(page)
  await share(page, footer)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('status')).toBeEmpty()
  expect(await page.evaluate(() => window.invitationCopied)).toBeUndefined()
})

test('native sharing errors fall back to clipboard copying', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: async () => { throw new DOMException('Unavailable', 'NotAllowedError') } })
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copiedInvitation = text } } })
  })
  const footer = await openFooter(page)
  await share(page, footer)
  await expect.poll(() => page.evaluate(() => window.copiedInvitation)).toBe(invitationText)
  await expect(page.getByRole('status')).toContainText('Invitation link copied')
})

test('failed copying retains an accessible manual sharing fallback and returns focus', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined })
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Unavailable') } } })
    document.execCommand = () => false
  })
  const footer = await openFooter(page, '/?guest=relatives#footer')
  await share(page, footer)
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('textbox')).toBeFocused()
  expect(await dialog.getByRole('textbox').inputValue()).toBe(invitationText)
  await dialog.getByRole('button', { name: 'Done', exact: true }).focus()
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button', { name: 'Close share invitation' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(footer.getByRole('button', { name: 'Share invitation', exact: true })).toBeFocused()
})

test('the subtle footer reveal runs once and only the initials retain a slow gold shimmer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const footer = await openFooter(page)
  await expect(footer).toHaveAttribute('data-reveal-state', 'waiting')
  const before = await footer.boundingBox()
  await showFooter(footer)
  await expect(footer).toHaveAttribute('data-reveal-state', 'complete', { timeout: 3000 })
  const after = await footer.boundingBox()
  expect(after.height).toBeCloseTo(before.height, 0)
  expect(after.width).toBeCloseTo(before.width, 0)
  await expect(footer.getByRole('button', { name: 'Share invitation', exact: true })).toBeVisible()
  const running = await footer.evaluate((element) => element.getAnimations({ subtree: true })
    .filter((animation) => animation.playState === 'running')
    .map((animation) => ({ name: animation.animationName, initials: Boolean(animation.effect.target.closest('.ft-initials')),
      duration: animation.effect.getTiming().duration, iterations: String(animation.effect.getTiming().iterations),
      keyframes: animation.effect.getKeyframes().map((frame) => Object.keys(frame)) })))
  expect(running).toHaveLength(1)
  expect(running[0].initials).toBe(true)
  expect(running[0].name).toMatch(/shimmer|foil|gold/i)
  expect(running[0].duration).toBeGreaterThanOrEqual(6000)
  expect(running[0].duration).toBeLessThanOrEqual(8000)
  expect(running[0].iterations).toBe('Infinity')
  expect(running[0].keyframes.flat()).not.toContain('transform')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await showFooter(footer)
  await expect(footer).toHaveAttribute('data-reveal-state', 'complete')
})

test('the footer uses restrained metallic gold for its signature, date, messages and share controls', async ({ page }) => {
  const footer = await openFooter(page)
  await showFooter(footer)
  const finish = await footer.evaluate((element) => {
    const paint = (node) => {
      const style = getComputedStyle(node)
      return { image: style.backgroundImage, clip: style.backgroundClip, shadow: style.textShadow, filter: style.filter,
        fill: style.fill, stroke: style.stroke, color: style.color }
    }
    const text = (selector) => {
      const node = element.querySelector(selector)
      return [node, ...node.querySelectorAll('span')].map(paint)
    }
    return { initials: text('.ft-initials'), date: text('.ft-date'), love: text('.ft-made-with-love'), share: text('.ft-share'),
      heart: paint(element.querySelector('.ft-made-with-love svg')), icon: paint(element.querySelector('.ft-share svg')) }
  })
  for (const [name, styles] of Object.entries(finish).filter(([name]) => !['heart', 'icon'].includes(name))) {
    const foil = styles.find((style) => style.image.includes('linear-gradient') && style.clip.includes('text'))
    expect(foil, `${name} must have a gold gradient clipped to the lettering`).toBeDefined()
    expect(foil.shadow).not.toBe('none')
  }
  expect(finish.heart.fill).not.toBe('none')
  expect(finish.heart.fill).not.toBe('rgba(0, 0, 0, 0)')
  expect(finish.icon.stroke).not.toBe('none')
  expect(finish.icon.stroke).not.toBe('rgba(0, 0, 0, 0)')
})

test('reduced motion reveals the footer immediately with no running decoration', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const footer = await openFooter(page)
  await showFooter(footer)
  await expect(footer).toHaveAttribute('data-reveal-state', 'complete')
  await expect(footer.getByRole('button', { name: 'Share invitation', exact: true })).toBeVisible()
  expect(await footer.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length)).toBe(0)
})
