import { test, expect } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })
const gate = page => page.locator('#wedding-opening-screen')
const intro = page => page.locator('#wedding-intro')
const film = page => page.locator('video[src="/videos/wedding-intro.mp4"]')

for (const [width, height] of [[320, 568], [390, 844], [430, 932], [1440, 1000]]) {
  test(`the opening fits ${width} by ${height}, with one centred original monogram and a small Play control`, async ({ page }, info) => {
    test.skip(info.project.name !== (width === 1440 ? 'desktop' : 'mobile'))
    await page.setViewportSize({ width, height })
    await page.addInitScript(() => {
      window.__openingMediaCalls = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function () { window.__openingMediaCalls.push(this.tagName); return play.call(this) }
    })
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(gate(page)).toHaveAttribute('data-state', 'waiting')
    const play = gate(page).getByRole('button', { name: 'Play', exact: true })
    await expect(play).toBeFocused()
    await expect(play).toBeVisible()
    await expect(gate(page).locator('img[src="/images/monogram.png"]')).toHaveCount(1)
    await expect.poll(() => gate(page).locator('img').first().evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true)
    await expect(page.locator('#home')).toHaveAttribute('data-prepared', 'true')
    const layout = await gate(page).evaluate(element => {
      const image = element.querySelector('img'), button = element.querySelector('button')
      return { rect: element.getBoundingClientRect().toJSON(), image: image.getBoundingClientRect().toJSON(),
        button: button.getBoundingClientRect().toJSON(), scrollWidth: document.documentElement.scrollWidth,
        overflow: getComputedStyle(document.body).overflow,
        background: getComputedStyle(element).backgroundColor,
        imageFit: getComputedStyle(image).objectFit,
        imageRatio: image.naturalWidth / image.naturalHeight,
        active: document.activeElement === button }
    })
    expect(layout.rect.width).toBeCloseTo(width, 0)
    expect(layout.rect.height).toBeCloseTo(height, 0)
    expect(layout.scrollWidth).toBe(width)
    expect(layout.overflow).toBe('hidden')
    expect(layout.active).toBe(true)
    expect((layout.image.left + layout.image.right) / 2).toBeCloseTo(width / 2, 0)
    expect(layout.image.width / layout.image.height).toBeCloseTo(layout.imageRatio, 2)
    expect(layout.image.top).toBeGreaterThan(0)
    expect(layout.image.bottom).toBeLessThan(height - 65)
    expect(layout.button.width).toBeLessThan(150)
    expect(layout.button.height).toBeGreaterThanOrEqual(43)
    expect(layout.button.bottom).toBeLessThanOrEqual(height)
    expect(layout.button.top).toBeGreaterThan(height / 2)
    expect(await page.evaluate(() => window.__openingMediaCalls)).toEqual([])
    await expect(intro(page)).toHaveAttribute('data-state', 'waiting')
    await expect(film(page)).toHaveJSProperty('paused', true)
    await expect(page.locator('audio')).toHaveJSProperty('paused', true)
    await expect(page.locator('#home')).toHaveAttribute('data-reveal-enabled', 'false')
    await page.screenshot({ path: `artifacts/opening-play-${width}.png` })
    // Keyboard focus remains on the only active gate control.
    await page.keyboard.press('Tab')
    await expect(play).toBeFocused()
  })
}

test('a single explicit Play starts real local audio and video without another interaction', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('audio')).toHaveCount(1)
  await expect(page.locator('audio')).toHaveJSProperty('paused', true)
  const play = gate(page).getByRole('button', { name: 'Play', exact: true })
  if (test.info().project.name === 'mobile') await play.tap()
  else await play.click()
  await expect(page.locator('audio')).toHaveJSProperty('paused', false)
  await expect.poll(() => page.locator('audio').evaluate(element => element.currentTime)).toBeGreaterThan(.1)
  await expect(page.locator('.music-caption')).toHaveText('Sound on')
  await expect(gate(page)).toHaveCount(0, { timeout: 10000 })
  await expect.poll(() => film(page).evaluate(element => element.currentTime)).toBeGreaterThan(.1)
  await expect(film(page)).toHaveJSProperty('muted', true)
  await expect(film(page)).toHaveJSProperty('playsInline', true)
  await expect(film(page)).toHaveJSProperty('controls', false)
  expect(errors).toEqual([])
})

test('the opening fades over decoded video rather than revealing an empty layer', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => {
    const opening = document.querySelector('#wedding-opening-screen'), video = document.querySelector('video')
    window.__gateSamples = []
    const observer = new MutationObserver(() => {
      if (opening.dataset.state !== 'fading') return
      observer.disconnect()
      const started = performance.now()
      const sample = () => {
        if (!opening.isConnected) { window.__gateElapsed = performance.now() - started; return }
        window.__gateSamples.push({ opacity: Number(getComputedStyle(opening).opacity),
          ready: video.readyState, playing: !video.paused, hero: document.querySelector('#home').dataset.revealEnabled })
        requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    observer.observe(opening, { attributes: true, attributeFilter: ['data-state'] })
  })
  await gate(page).getByRole('button', { name: 'Play', exact: true }).click()
  await expect(gate(page)).toHaveCount(0, { timeout: 10000 })
  const result = await page.evaluate(() => ({ samples: window.__gateSamples, elapsed: window.__gateElapsed }))
  expect(result.samples.length).toBeGreaterThan(8)
  expect(result.samples.every(sample => sample.ready >= 2 && sample.playing && sample.hero === 'false')).toBe(true)
  expect(result.samples.some(sample => sample.opacity > .25 && sample.opacity < .75)).toBe(true)
  expect(result.samples.every((sample, index) => !index || sample.opacity <= result.samples[index - 1].opacity + .01)).toBe(true)
  expect(result.elapsed).toBeGreaterThanOrEqual(950)
  expect(result.elapsed).toBeLessThan(1500)
})
