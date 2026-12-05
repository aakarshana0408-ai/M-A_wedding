# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: music.spec.js >> allowed autoplay starts without a guest gesture during the intro
- Location: tests\e2e\music.spec.js:111:1

# Error details

```
Error: expect(locator).toHaveJSProperty(expected) failed

Locator:  locator('audio')
Expected: false
Received: true
Timeout:  5000ms

Call log:
  - Expect "toHaveJSProperty" locator('audio') with timeout 5000ms
  - waiting for locator('audio')
    14 × locator resolved to <audio loop="" preload="auto" src="/audio/wedding-music.mp3"></audio>
       - unexpected value "true"

```

```yaml
- status
- dialog "Wedding invitation introduction":
  - button "Skip intro"
  - button "Play background music":
    - img
  - text: Sound off
```

# Test source

```ts
  14  |   wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28)
  15  |   wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34)
  16  |   wav.write('data', 36); wav.writeUInt32LE(samples * 2, 40)
  17  |   return wav
  18  | }
  19  | 
  20  | async function fixture(page, { preference, blockUntilGesture = true } = {}) {
  21  |   await page.route('**/src/config/wedding.js', async (route) => {
  22  |     const response = await route.fetch(), body = await response.text()
  23  |     expect(body).toMatch(/music:\s*\{[^}]*\}/)
  24  |     await route.fulfill({ response, body: body.replace(/music:\s*\{[^}]*\}/,
  25  |       "music: { enabled: true, src: '/audio/wedding-music.mp3', volume: 0.35 }") })
  26  |   })
  27  |   await page.route('**/audio/wedding-music.mp3', (route) => route.fulfill({
  28  |     status: 200, contentType: 'audio/wav', body: silentPCM(),
  29  |   }))
  30  |   await page.addInitScript(({ preference, blockUntilGesture }) => {
  31  |     if (preference === undefined) localStorage.removeItem('wedding-sound-enabled')
  32  |     else localStorage.setItem('wedding-sound-enabled', String(preference))
  33  |     window.__music = { calls: [], pauses: [], loads: [], volume: [], gesture: false }
  34  |     const originalPlay = HTMLMediaElement.prototype.play
  35  |     const originalPause = HTMLMediaElement.prototype.pause
  36  |     const originalLoad = HTMLMediaElement.prototype.load
  37  |     window.addEventListener('pointerdown', () => { window.__music.gesture = true }, { capture: true })
  38  |     window.addEventListener('keydown', () => { window.__music.gesture = true }, { capture: true })
  39  |     HTMLMediaElement.prototype.play = function () {
  40  |       if (this.tagName !== 'AUDIO') return originalPlay.call(this)
  41  |       window.__music.calls.push({ at: performance.now(), current: this.currentTime, volume: this.volume,
  42  |         videoPlaying: Boolean(document.querySelector('video') && !document.querySelector('video').paused && document.querySelector('video').readyState >= 3),
  43  |         gesture: window.__music.gesture })
  44  |       if (blockUntilGesture && !window.__music.gesture) {
  45  |         return Promise.reject(new DOMException('Gesture required by the test browser', 'NotAllowedError'))
  46  |       }
  47  |       const result = originalPlay.call(this)
  48  |       result?.then(() => {
  49  |         const start = performance.now(), element = this
  50  |         const record = () => {
  51  |           window.__music.volume.push({ elapsed: performance.now() - start, volume: element.volume })
  52  |           if (performance.now() - start < 800) requestAnimationFrame(record)
  53  |         }
  54  |         requestAnimationFrame(record)
  55  |       }).catch(() => {})
  56  |       return result
  57  |     }
  58  |     HTMLMediaElement.prototype.pause = function () {
  59  |       if (this.tagName === 'AUDIO') window.__music.pauses.push({ at: performance.now(), current: this.currentTime })
  60  |       return originalPause.call(this)
  61  |     }
  62  |     HTMLMediaElement.prototype.load = function () {
  63  |       if (this.tagName === 'AUDIO') window.__music.loads.push({ at: performance.now(), current: this.currentTime })
  64  |       return originalLoad.call(this)
  65  |     }
  66  |   }, { preference, blockUntilGesture })
  67  | }
  68  | 
  69  | async function tapIntro(page) {
  70  |   const { width, height } = page.viewportSize()
  71  |   if (test.info().project.name === 'mobile') await page.touchscreen.tap(width / 2, height * .72)
  72  |   else await page.mouse.click(width / 2, height * .72)
  73  | }
  74  | 
  75  | async function openPlayingIntro(page) {
  76  |   await page.goto('/', { waitUntil: 'domcontentloaded' })
  77  |   await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  78  |   await expect.poll(() => video(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  79  |   await expect(audio(page)).toHaveCount(1)
  80  | }
  81  | 
  82  | async function unlockAudio(page) {
  83  |   await tapIntro(page)
  84  |   await expect.poll(() => audio(page).evaluate((element) => element.paused)).toBe(false)
  85  |   await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  86  | }
  87  | 
  88  | test('fresh visits try the local soundtrack with the muted video and recover on the first tap', async ({ page }) => {
  89  |   await fixture(page)
  90  |   await openPlayingIntro(page)
  91  |   await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  92  |   const attempt = await page.evaluate(() => window.__music.calls[0])
  93  |   expect(attempt.gesture).toBe(false)
  94  |   expect(await video(page).evaluate((element) => element.muted)).toBe(true)
  95  |   expect(await audio(page).evaluate((element) => element.paused)).toBe(true)
  96  |   await expect(page.locator('.music-caption')).toHaveText('Sound off')
  97  |   await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'false')
  98  |   await unlockAudio(page)
  99  |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  100 |   await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'true')
  101 |   expect(await page.evaluate(() => window.__music.calls.at(-1).gesture)).toBe(true)
  102 |   await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  103 |   const media = await audio(page).evaluate((element) => ({ loop: element.loop, src: element.getAttribute('src'), controls: element.controls }))
  104 |   expect(media).toEqual({ loop: true, src: '/audio/wedding-music.mp3', controls: false })
  105 |   await expect.poll(() => audio(page).evaluate((element) => element.volume)).toBeCloseTo(.35, 2)
  106 |   const samples = await page.evaluate(() => window.__music.volume)
  107 |   expect(samples.some((sample) => sample.elapsed < 300 && sample.volume > 0 && sample.volume < .34)).toBe(true)
  108 |   expect(samples.some((sample) => sample.elapsed >= 450 && sample.elapsed <= 750 && Math.abs(sample.volume - .35) < .015)).toBe(true)
  109 | })
  110 | 
  111 | test('allowed autoplay starts without a guest gesture during the intro', async ({ page }) => {
  112 |   await fixture(page, { blockUntilGesture: false })
  113 |   await openPlayingIntro(page)
> 114 |   await expect(audio(page)).toHaveJSProperty('paused', false)
      |                             ^ Error: expect(locator).toHaveJSProperty(expected) failed
  115 |   await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  116 |   expect(await page.evaluate(() => window.__music.calls[0].gesture)).toBe(false)
  117 |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  118 | })
  119 | 
  120 | test('music attempts autoplay immediately while the intro video is loading and retries on the first tap', async ({ page }) => {
  121 |   await fixture(page)
  122 |   let releaseVideo
  123 |   const delayedVideo = new Promise(resolve => { releaseVideo = resolve })
  124 |   await page.route('**/videos/wedding-intro.mp4', async route => {
  125 |     await delayedVideo
  126 |     await route.continue()
  127 |   })
  128 |   try {
  129 |     await page.goto('/', { waitUntil: 'domcontentloaded' })
  130 |     await expect(audio(page)).toHaveCount(1)
  131 |     await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  132 |     await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  133 |     const initialAttempt = await page.evaluate(() => window.__music.calls[0])
  134 |     expect(initialAttempt.gesture).toBe(false)
  135 |     expect(initialAttempt.videoPlaying).toBe(false)
  136 |     await unlockAudio(page)
  137 |     const attempt = await page.evaluate(() => window.__music.calls.at(-1))
  138 |     expect(attempt.gesture).toBe(true)
  139 |     expect(attempt.videoPlaying).toBe(false)
  140 |     const calls = await page.evaluate(() => window.__music.calls.length)
  141 |     releaseVideo()
  142 |     await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
  143 |     expect(await page.evaluate(() => window.__music.calls.length)).toBe(calls)
  144 |     await expect(audio(page)).toHaveJSProperty('paused', false)
  145 |   } finally {
  146 |     releaseVideo()
  147 |   }
  148 | })
  149 | 
  150 | test('one audio element keeps playing across real video completion, the crossfade, hero reveal, closing and footer', async ({ page }) => {
  151 |   const errors = []
  152 |   page.on('pageerror', (error) => errors.push(error.message))
  153 |   await fixture(page, { preference: true })
  154 |   await openPlayingIntro(page)
  155 |   await unlockAudio(page)
  156 |   await audio(page).evaluate((element) => {
  157 |     window.__persistentAudio = element
  158 |     window.__continuityStart = { time: element.currentTime, at: performance.now(), pauses: window.__music.pauses.length,
  159 |       calls: window.__music.calls.length, loads: window.__music.loads.length }
  160 |     window.__musicTimeline = []
  161 |     const record = () => {
  162 |       window.__musicTimeline.push({ time: element.currentTime, paused: element.paused, same: document.querySelector('audio') === element })
  163 |       if (!window.__stopMusicTimeline) requestAnimationFrame(record)
  164 |     }
  165 |     requestAnimationFrame(record)
  166 |   })
  167 |   await video(page).evaluate(async (element) => {
  168 |     // Use a real browser ended event; music is not sought or otherwise changed.
  169 |     element.currentTime = element.duration - .18
  170 |     await element.play()
  171 |   })
  172 |   await expect(intro(page)).toHaveAttribute('data-state', 'holding')
  173 |   await expect(intro(page)).toHaveAttribute('data-state', 'fading')
  174 |   expect(await audio(page).evaluate((element) => element.paused)).toBe(false)
  175 |   await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  176 |   await expect(page.locator('#home')).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  177 |   for (const section of ['.families-section', '#celebrations', '#wedding', '#venue', '#save-the-date', '#closing', '#footer']) {
  178 |     const target = page.locator(section)
  179 |     await expect(target).toHaveCount(1)
  180 |     await target.scrollIntoViewIfNeeded()
  181 |     expect(await audio(page).evaluate((element) => element.paused)).toBe(false)
  182 |   }
  183 |   const result = await audio(page).evaluate((element) => {
  184 |     window.__stopMusicTimeline = true
  185 |     return { same: element === window.__persistentAudio, current: element.currentTime, start: window.__continuityStart,
  186 |       timeline: window.__musicTimeline, calls: window.__music.calls.length, pauses: window.__music.pauses.length,
  187 |       loads: window.__music.loads.length, elapsed: (performance.now() - window.__continuityStart.at) / 1000 }
  188 |   })
  189 |   expect(result.same).toBe(true)
  190 |   expect(result.pauses).toBe(result.start.pauses)
  191 |   expect(result.calls).toBe(result.start.calls)
  192 |   expect(result.loads).toBe(result.start.loads)
  193 |   expect(result.current - result.start.time).toBeGreaterThan(result.elapsed - .8)
  194 |   expect(result.timeline.every((sample) => sample.same && !sample.paused)).toBe(true)
  195 |   expect(result.timeline.every((sample, index) => index === 0 || sample.time >= result.timeline[index - 1].time)).toBe(true)
  196 |   await expect(audio(page)).toHaveCount(1)
  197 |   expect(errors).toEqual([])
  198 | })
  199 | 
  200 | test('a previous visit mute does not suppress the default-on attempt or first-tap playback', async ({ page }) => {
  201 |   await fixture(page, { preference: false })
  202 |   await openPlayingIntro(page)
  203 |   await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  204 |   await unlockAudio(page)
  205 |   expect(await video(page).evaluate((element) => element.muted)).toBe(true)
  206 |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  207 |   // Reading or migrating stale storage is unnecessary; the new visit owns its choice.
  208 |   expect(await page.evaluate(() => localStorage.getItem('wedding-sound-enabled'))).toBe('false')
  209 | })
  210 | 
  211 | test('manual mute remains respected by later intro taps, transitions, scrolling and clicks', async ({ page }) => {
  212 |   await fixture(page)
  213 |   await openPlayingIntro(page)
  214 |   await unlockAudio(page)
```