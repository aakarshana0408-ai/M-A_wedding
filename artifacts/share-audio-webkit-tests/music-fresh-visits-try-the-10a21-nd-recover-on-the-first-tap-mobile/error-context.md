# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: music.spec.js >> fresh visits try the local soundtrack with the muted video and recover on the first tap
- Location: tests\e2e\music.spec.js:88:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [aria-hidden] [ref=e3]:
    - link [ref=e4]:
      - /url: "#main-content"
      - text: Skip to invitation
    - main [ref=e5]:
      - region [ref=e6]:
        - heading [level=1] [ref=e10]
      - region [ref=e18]:
        - generic [ref=e20]:
          - paragraph [ref=e25]: A UNION OF HEARTS & FAMILIES
          - heading [level=2] [ref=e31]:
            - generic [ref=e32]: Together with
            - generic [ref=e33]:
              - text: our
              - emphasis [ref=e34]: Families
          - paragraph [ref=e40]: With the blessings of our parents, we warmly invite you to celebrate our wedding.
          - group [ref=e41]:
            - paragraph [ref=e42]:
              - generic [ref=e45]: GROOM'S FAMILY
            - heading [level=3] [ref=e48]:
              - generic [ref=e49]: V. Gnanavel
              - generic [ref=e50]: "&"
              - generic [ref=e51]: S. Usharani
            - paragraph [ref=e52]:
              - generic [ref=e56]: Salem
          - group [ref=e64]:
            - paragraph [ref=e65]:
              - generic [ref=e68]: BRIDE'S FAMILY
            - heading [level=3] [ref=e71]:
              - generic [ref=e72]: T. Jaysankar
              - generic [ref=e73]: "&"
              - generic [ref=e74]: J. Jaya
            - paragraph [ref=e75]:
              - generic [ref=e79]: Coimbatore
          - paragraph [ref=e87]: Your presence is our happiness.
      - region [ref=e95]:
        - generic [ref=e96]:
          - generic:
            - heading [level=2]: Our Reception
            - paragraph: SUNDAY
            - button [ref=e97] [cursor=pointer]:
              - time [ref=e98]:
                - generic [ref=e99]: FEBRUARY
                - generic [ref=e100]: "07"
                - generic [ref=e101]: "2027"
            - paragraph:
              - generic: 6:00 PM – 9:00 PM IST
            - paragraph:
              - generic: SSKR THIRUMANA MAHAL OMALUR
      - region [ref=e102]:
        - generic [ref=e103]:
          - generic:
            - paragraph: We invite you to
            - heading [level=2]: Our Wedding
            - paragraph: ◇ MONDAY ◇
            - button [ref=e104] [cursor=pointer]:
              - time [ref=e105]:
                - generic [ref=e106]: "08"
                - generic [ref=e107]: FEBRUARY
                - generic [ref=e108]: "2027"
            - paragraph:
              - generic: 6:00 AM – 7:00 AM IST
            - paragraph:
              - generic: SSKR Thirumana Mahal Omalur
      - region [ref=e109]:
        - generic [ref=e111]:
          - heading [level=2] [ref=e112]:
            - emphasis [ref=e113]: Venue
          - heading [level=3] [ref=e165]: SSKR Thirumana Mahal
          - generic [ref=e166]:
            - generic [ref=e167]: Velagoundan Pudhur, Omalur,
            - generic [ref=e168]: Omalur–Tharamangalam Main Road,
            - generic [ref=e169]: Salem, Tamil Nadu.
          - link [ref=e171]:
            - /url: https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur
            - generic [ref=e177]: Scan or Tap for Directions
          - paragraph [ref=e178]: We look forward to celebrating with you.
      - region [ref=e186]:
        - generic [ref=e188]:
          - heading [level=2] [ref=e190]: Save the Date
          - heading [level=3] [ref=e198]: February 2027
          - table [ref=e199]:
            - rowgroup [ref=e200]:
              - row [ref=e201]:
                - columnheader [ref=e202]: S
                - columnheader [ref=e203]: M
                - columnheader [ref=e204]: T
                - columnheader [ref=e205]: W
                - columnheader [ref=e206]: T
                - columnheader [ref=e207]: F
                - columnheader [ref=e208]: S
            - rowgroup [ref=e209]:
              - row [ref=e210]:
                - cell [ref=e211]
                - cell [ref=e212]:
                  - time [ref=e213]: "1"
                - cell [ref=e214]:
                  - time [ref=e215]: "2"
                - cell [ref=e216]:
                  - time [ref=e217]: "3"
                - cell [ref=e218]:
                  - time [ref=e219]: "4"
                - cell [ref=e220]:
                  - time [ref=e221]: "5"
                - cell [ref=e222]:
                  - time [ref=e223]: "6"
              - row [ref=e224]:
                - cell [ref=e225]:
                  - time [ref=e229]: "7"
                - cell [ref=e230]:
                  - button [ref=e231] [cursor=pointer]:
                    - time [ref=e234]: "8"
                - cell [ref=e235]:
                  - time [ref=e236]: "9"
                - cell [ref=e237]:
                  - time [ref=e238]: "10"
                - cell [ref=e239]:
                  - time [ref=e240]: "11"
                - cell [ref=e241]:
                  - time [ref=e242]: "12"
                - cell [ref=e243]:
                  - time [ref=e244]: "13"
              - row [ref=e245]:
                - cell [ref=e246]:
                  - time [ref=e247]: "14"
                - cell [ref=e248]:
                  - time [ref=e249]: "15"
                - cell [ref=e250]:
                  - time [ref=e251]: "16"
                - cell [ref=e252]:
                  - time [ref=e253]: "17"
                - cell [ref=e254]:
                  - time [ref=e255]: "18"
                - cell [ref=e256]:
                  - time [ref=e257]: "19"
                - cell [ref=e258]:
                  - time [ref=e259]: "20"
              - row [ref=e260]:
                - cell [ref=e261]:
                  - time [ref=e262]: "21"
                - cell [ref=e263]:
                  - time [ref=e264]: "22"
                - cell [ref=e265]:
                  - time [ref=e266]: "23"
                - cell [ref=e267]:
                  - time [ref=e268]: "24"
                - cell [ref=e269]:
                  - time [ref=e270]: "25"
                - cell [ref=e271]:
                  - time [ref=e272]: "26"
                - cell [ref=e273]:
                  - time [ref=e274]: "27"
              - row [ref=e275]:
                - cell [ref=e276]:
                  - time [ref=e277]: "28"
                - cell [ref=e278]
                - cell [ref=e279]
                - cell [ref=e280]
                - cell [ref=e281]
                - cell [ref=e282]
                - cell [ref=e283]
          - timer [ref=e307]:
            - generic [ref=e308]:
              - generic [ref=e309]: "64"
              - generic [ref=e310]: Days
            - generic [ref=e311]:
              - generic [ref=e312]: "13"
              - generic [ref=e313]: Hours
            - generic [ref=e314]:
              - generic [ref=e315]: "42"
              - generic [ref=e316]: Minutes
            - generic [ref=e317]:
              - generic [ref=e318]: "14"
              - generic [ref=e319]: Seconds
      - region [ref=e327]:
        - generic [ref=e329]:
          - paragraph [ref=e330]: இனிய திருமண நல்வாழ்த்துக்கள்
          - paragraph [ref=e331]: A DAY TO CHERISH, WITH YOU
          - heading [level=2] [ref=e332]: Come for the celebration.
          - paragraph [ref=e333]: Stay in our memories.
          - paragraph [ref=e334]: Your presence and blessings will make our special day even more memorable. We look forward to celebrating with you.
          - paragraph [ref=e335]: With love,
          - paragraph [ref=e336]: Murali krishnan
          - paragraph [ref=e337]: "&"
          - paragraph [ref=e338]: Archana
          - paragraph [ref=e339]: With best compliments from friends and relatives.
    - contentinfo [ref=e340]:
      - generic [ref=e341]:
        - generic [ref=e342]:
          - link [ref=e343]:
            - /url: "#home"
            - text: M & A M & A
          - generic [ref=e347]:
            - paragraph [ref=e348]: 08 FEBRUARY 2027
            - paragraph [ref=e349]:
              - generic [ref=e350]: Made with love.
        - button [ref=e357] [cursor=pointer]:
          - generic [ref=e364]: Share invitation
  - status
  - dialog "Wedding invitation introduction" [ref=e365]:
    - generic [ref=e366]:
      - generic "Cinematic wedding invitation introduction" [active] [ref=e367]
      - button "Skip intro" [ref=e368] [cursor=pointer]
    - generic [ref=e369]:
      - button "Pause background music" [pressed] [ref=e370] [cursor=pointer]
      - generic [ref=e374]: Sound on
```

# Test source

```ts
  8   | 
  9   | function silentPCM(seconds = 60) {
  10  |   // A browser-only decoding fixture, never a replacement project soundtrack.
  11  |   const rate = 8000, samples = rate * seconds, wav = Buffer.alloc(44 + samples * 2)
  12  |   wav.write('RIFF', 0); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8)
  13  |   wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22)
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
  93  |   expect(attempt.videoPlaying).toBe(true)
  94  |   expect(attempt.gesture).toBe(false)
  95  |   expect(await video(page).evaluate((element) => element.muted)).toBe(true)
  96  |   expect(await audio(page).evaluate((element) => element.paused)).toBe(true)
  97  |   await expect(page.locator('.music-caption')).toHaveText('Sound off')
  98  |   await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'false')
  99  |   await unlockAudio(page)
  100 |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  101 |   await expect(page.locator('.music-button')).toHaveAttribute('aria-pressed', 'true')
  102 |   expect(await page.evaluate(() => window.__music.calls.at(-1).gesture)).toBe(true)
  103 |   await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  104 |   const media = await audio(page).evaluate((element) => ({ loop: element.loop, src: element.getAttribute('src'), controls: element.controls }))
  105 |   expect(media).toEqual({ loop: true, src: '/audio/wedding-music.mp3', controls: false })
  106 |   await expect.poll(() => audio(page).evaluate((element) => element.volume)).toBeCloseTo(.35, 2)
  107 |   const samples = await page.evaluate(() => window.__music.volume)
> 108 |   expect(samples.some((sample) => sample.elapsed < 300 && sample.volume > 0 && sample.volume < .34)).toBe(true)
      |                                                                                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  109 |   expect(samples.some((sample) => sample.elapsed >= 450 && sample.elapsed <= 750 && Math.abs(sample.volume - .35) < .015)).toBe(true)
  110 | })
  111 | 
  112 | test('allowed autoplay starts without a guest gesture when the intro starts', async ({ page }) => {
  113 |   await fixture(page, { blockUntilGesture: false })
  114 |   await openPlayingIntro(page)
  115 |   await expect(audio(page)).toHaveJSProperty('paused', false)
  116 |   await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(.04)
  117 |   expect(await page.evaluate(() => window.__music.calls[0].gesture)).toBe(false)
  118 |   expect(await page.evaluate(() => window.__music.calls[0].videoPlaying)).toBe(true)
  119 |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  120 | })
  121 | 
  122 | test('the first opening tap unlocks music even before the intro video can start', async ({ page }) => {
  123 |   await fixture(page)
  124 |   let releaseVideo
  125 |   const delayedVideo = new Promise(resolve => { releaseVideo = resolve })
  126 |   await page.route('**/videos/wedding-intro.mp4', async route => {
  127 |     await delayedVideo
  128 |     await route.continue()
  129 |   })
  130 |   try {
  131 |     await page.goto('/', { waitUntil: 'domcontentloaded' })
  132 |     await expect(audio(page)).toHaveCount(1)
  133 |     await expect(intro(page)).toHaveAttribute('data-state', 'playing')
  134 |     expect(await page.evaluate(() => window.__music.calls.length)).toBe(0)
  135 |     await unlockAudio(page)
  136 |     const attempt = await page.evaluate(() => window.__music.calls[0])
  137 |     expect(attempt.gesture).toBe(true)
  138 |     expect(attempt.videoPlaying).toBe(false)
  139 |     const calls = await page.evaluate(() => window.__music.calls.length)
  140 |     releaseVideo()
  141 |     await expect.poll(() => video(page).evaluate(element => element.currentTime)).toBeGreaterThan(.04)
  142 |     expect(await page.evaluate(() => window.__music.calls.length)).toBe(calls)
  143 |     await expect(audio(page)).toHaveJSProperty('paused', false)
  144 |   } finally {
  145 |     releaseVideo()
  146 |   }
  147 | })
  148 | 
  149 | test('one audio element keeps playing across real video completion, the crossfade, hero reveal, closing and footer', async ({ page }) => {
  150 |   const errors = []
  151 |   page.on('pageerror', (error) => errors.push(error.message))
  152 |   await fixture(page, { preference: true })
  153 |   await openPlayingIntro(page)
  154 |   await unlockAudio(page)
  155 |   await audio(page).evaluate((element) => {
  156 |     window.__persistentAudio = element
  157 |     window.__continuityStart = { time: element.currentTime, at: performance.now(), pauses: window.__music.pauses.length,
  158 |       calls: window.__music.calls.length, loads: window.__music.loads.length }
  159 |     window.__musicTimeline = []
  160 |     const record = () => {
  161 |       window.__musicTimeline.push({ time: element.currentTime, paused: element.paused, same: document.querySelector('audio') === element })
  162 |       if (!window.__stopMusicTimeline) requestAnimationFrame(record)
  163 |     }
  164 |     requestAnimationFrame(record)
  165 |   })
  166 |   await video(page).evaluate(async (element) => {
  167 |     // Use a real browser ended event; music is not sought or otherwise changed.
  168 |     element.currentTime = element.duration - .18
  169 |     await element.play()
  170 |   })
  171 |   await expect(intro(page)).toHaveAttribute('data-state', 'holding')
  172 |   await expect(intro(page)).toHaveAttribute('data-state', 'fading')
  173 |   expect(await audio(page).evaluate((element) => element.paused)).toBe(false)
  174 |   await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  175 |   await expect(page.locator('#home')).toHaveAttribute('data-phase', 'complete', { timeout: 5500 })
  176 |   for (const section of ['.families-section', '#celebrations', '#wedding', '#venue', '#save-the-date', '#closing', '#footer']) {
  177 |     const target = page.locator(section)
  178 |     await expect(target).toHaveCount(1)
  179 |     await target.scrollIntoViewIfNeeded()
  180 |     expect(await audio(page).evaluate((element) => element.paused)).toBe(false)
  181 |   }
  182 |   const result = await audio(page).evaluate((element) => {
  183 |     window.__stopMusicTimeline = true
  184 |     return { same: element === window.__persistentAudio, current: element.currentTime, start: window.__continuityStart,
  185 |       timeline: window.__musicTimeline, calls: window.__music.calls.length, pauses: window.__music.pauses.length,
  186 |       loads: window.__music.loads.length, elapsed: (performance.now() - window.__continuityStart.at) / 1000 }
  187 |   })
  188 |   expect(result.same).toBe(true)
  189 |   expect(result.pauses).toBe(result.start.pauses)
  190 |   expect(result.calls).toBe(result.start.calls)
  191 |   expect(result.loads).toBe(result.start.loads)
  192 |   expect(result.current - result.start.time).toBeGreaterThan(result.elapsed - .8)
  193 |   expect(result.timeline.every((sample) => sample.same && !sample.paused)).toBe(true)
  194 |   expect(result.timeline.every((sample, index) => index === 0 || sample.time >= result.timeline[index - 1].time)).toBe(true)
  195 |   await expect(audio(page)).toHaveCount(1)
  196 |   expect(errors).toEqual([])
  197 | })
  198 | 
  199 | test('a previous visit mute does not suppress the default-on attempt or first-tap playback', async ({ page }) => {
  200 |   await fixture(page, { preference: false })
  201 |   await openPlayingIntro(page)
  202 |   await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  203 |   await unlockAudio(page)
  204 |   expect(await video(page).evaluate((element) => element.muted)).toBe(true)
  205 |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  206 |   // Reading or migrating stale storage is unnecessary; the new visit owns its choice.
  207 |   expect(await page.evaluate(() => localStorage.getItem('wedding-sound-enabled'))).toBe('false')
  208 | })
```