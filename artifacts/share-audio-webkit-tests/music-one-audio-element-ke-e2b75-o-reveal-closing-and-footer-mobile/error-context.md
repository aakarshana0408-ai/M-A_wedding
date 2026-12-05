# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: music.spec.js >> one audio element keeps playing across real video completion, the crossfade, hero reveal, closing and footer
- Location: tests\e2e\music.spec.js:149:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: locator('#wedding-intro')
Expected: "holding"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" locator('#wedding-intro') with timeout 5000ms
  - waiting for locator('#wedding-intro')
    5 × locator resolved to <section role="dialog" aria-modal="true" id="wedding-intro" data-state="playing" class="wedding-intro" aria-owns="invitation-sound" aria-label="Wedding invitation introduction">…</section>
      - unexpected value "playing"
    5 × locator resolved to <section role="dialog" aria-modal="true" id="wedding-intro" data-state="fading" class="wedding-intro" aria-owns="invitation-sound" aria-label="Wedding invitation introduction">…</section>
      - unexpected value "fading"

```

```yaml
- link "Skip to invitation":
  - /url: "#main-content"
- main:
  - region "Murali krishnan & Archana":
    - group "With divine blessings of Shiva and Parvati, Ganesha, and Murugan"
    - img "Murali krishnan and Archana's custom intertwined gold MA monogram"
    - paragraph: THE WEDDING OF
    - heading "Murali krishnan & Archana" [level=1]
    - time: Monday, 08 February 2027
    - paragraph: Omalur, Tamil Nadu
    - img "A Tamil bride in a golden silk saree and jasmine braid and a groom in an ivory veshti seated together, viewed from behind."
    - button "Continue to invitation"
  - region "Together with our Families":
    - paragraph: A UNION OF HEARTS & FAMILIES
    - heading "Together with our Families" [level=2]:
      - text: Together with our
      - emphasis: Families
    - paragraph: With the blessings of our parents, we warmly invite you to celebrate our wedding.
    - group "GROOM'S FAMILY":
      - paragraph: GROOM'S FAMILY
      - heading "V. Gnanavel & S. Usharani" [level=3]
      - paragraph: Salem
    - group "BRIDE'S FAMILY":
      - paragraph: BRIDE'S FAMILY
      - heading "T. Jaysankar & J. Jaya" [level=3]
      - paragraph: Coimbatore
    - paragraph: Your presence is our happiness.
  - region "Our Reception":
    - heading "Our Reception" [level=2]
    - paragraph: SUNDAY
    - button "Add wedding reception on FEBRUARY 07 2027 to calendar":
      - time: FEBRUARY 07 2027
    - paragraph: 6:00 PM – 9:00 PM IST
    - paragraph: SSKR THIRUMANA MAHAL OMALUR
  - region "Our Wedding":
    - paragraph: We invite you to
    - heading "Our Wedding" [level=2]
    - paragraph: ◇ MONDAY ◇
    - button "Add wedding muhurtham on 08 February 2027 to calendar":
      - time: 08 FEBRUARY 2027
    - paragraph: 6:00 AM – 7:00 AM IST
    - paragraph: SSKR Thirumana Mahal Omalur
  - region "Venue":
    - heading "Venue" [level=2]:
      - emphasis: Venue
    - heading "SSKR Thirumana Mahal" [level=3]
    - text: Velagoundan Pudhur, Omalur, Omalur–Tharamangalam Main Road, Salem, Tamil Nadu.
    - link "Scan or Tap for Directions — open venue location in Google Maps":
      - /url: https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur
      - img "Google Maps location for SSKR Thirumana Mahal"
      - text: Scan or Tap for Directions
    - paragraph: We look forward to celebrating with you.
  - region "Save the Date":
    - heading "Save the Date" [level=2]
    - heading "February 2027" [level=3]
    - table "February 2027":
      - rowgroup:
        - row "Sunday Monday Tuesday Wednesday Thursday Friday Saturday":
          - columnheader "Sunday": S
          - columnheader "Monday": M
          - columnheader "Tuesday": T
          - columnheader "Wednesday": W
          - columnheader "Thursday": T
          - columnheader "Friday": F
          - columnheader "Saturday": S
      - rowgroup:
        - row "1 2 3 4 5 6":
          - cell
          - cell "1":
            - time: "1"
          - cell "2":
            - time: "2"
          - cell "3":
            - time: "3"
          - cell "4":
            - time: "4"
          - cell "5":
            - time: "5"
          - cell "6":
            - time: "6"
        - row "7 Add 8 February 2027 wedding to your calendar 9 10 11 12 13":
          - cell "7":
            - time: "7"
          - cell "Add 8 February 2027 wedding to your calendar":
            - button "Add 8 February 2027 wedding to your calendar":
              - time: "8"
          - cell "9":
            - time: "9"
          - cell "10":
            - time: "10"
          - cell "11":
            - time: "11"
          - cell "12":
            - time: "12"
          - cell "13":
            - time: "13"
        - row "14 15 16 17 18 19 20":
          - cell "14":
            - time: "14"
          - cell "15":
            - time: "15"
          - cell "16":
            - time: "16"
          - cell "17":
            - time: "17"
          - cell "18":
            - time: "18"
          - cell "19":
            - time: "19"
          - cell "20":
            - time: "20"
        - row "21 22 23 24 25 26 27":
          - cell "21":
            - time: "21"
          - cell "22":
            - time: "22"
          - cell "23":
            - time: "23"
          - cell "24":
            - time: "24"
          - cell "25":
            - time: "25"
          - cell "26":
            - time: "26"
          - cell "27":
            - time: "27"
        - row "28":
          - cell "28":
            - time: "28"
          - cell
          - cell
          - cell
          - cell
          - cell
          - cell
    - timer "64 days, 13 hours, 41 minutes, 56 seconds until the wedding": 64 Days 13 Hours 41 Minutes 56 Seconds
  - region "Come for the celebration.":
    - paragraph: இனிய திருமண நல்வாழ்த்துக்கள்
    - paragraph: A DAY TO CHERISH, WITH YOU
    - heading "Come for the celebration." [level=2]
    - paragraph: Stay in our memories.
    - paragraph: Your presence and blessings will make our special day even more memorable. We look forward to celebrating with you.
    - paragraph: With love,
    - paragraph: Murali krishnan
    - paragraph: "&"
    - paragraph: Archana
    - paragraph: With best compliments from friends and relatives.
- contentinfo "Wedding invitation footer":
  - link "M and A — back to invitation":
    - /url: "#home"
    - text: M & A M & A
  - paragraph: 08 FEBRUARY 2027
  - paragraph: Made with love.
  - button "Share invitation"
- status
- button "Pause background music" [pressed]:
  - img
- text: Sound on
```

# Test source

```ts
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
  108 |   expect(samples.some((sample) => sample.elapsed < 300 && sample.volume > 0 && sample.volume < .34)).toBe(true)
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
> 171 |   await expect(intro(page)).toHaveAttribute('data-state', 'holding')
      |                             ^ Error: expect(locator).toHaveAttribute(expected) failed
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
  209 | 
  210 | test('manual mute remains respected by later intro taps, transitions, scrolling and clicks', async ({ page }) => {
  211 |   await fixture(page)
  212 |   await openPlayingIntro(page)
  213 |   await unlockAudio(page)
  214 |   await page.getByRole('button', { name: 'Pause background music', exact: true }).click()
  215 |   await expect(audio(page)).toHaveJSProperty('paused', true)
  216 |   const calls = await page.evaluate(() => window.__music.calls.length)
  217 |   const position = await audio(page).evaluate(element => element.currentTime)
  218 |   await tapIntro(page)
  219 |   await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  220 |   await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  221 |   await page.locator('#footer').scrollIntoViewIfNeeded()
  222 |   await page.locator('.ft-initials').click()
  223 |   await expect(page.getByRole('button', { name: 'Play background music', exact: true })).toBeVisible()
  224 |   expect(await page.evaluate(() => window.__music.calls.length)).toBe(calls)
  225 |   await expect(audio(page)).toHaveJSProperty('paused', true)
  226 |   expect(await audio(page).evaluate(element => element.currentTime)).toBeCloseTo(position, 2)
  227 |   await expect(page.locator('.music-caption')).toHaveText('Sound off')
  228 | })
  229 | 
  230 | test('the existing sound toggle pauses and resumes the same track from its current position', async ({ page }) => {
  231 |   await fixture(page)
  232 |   await openPlayingIntro(page)
  233 |   await unlockAudio(page)
  234 |   await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  235 |   await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
  236 |   await page.locator('#footer').scrollIntoViewIfNeeded()
  237 |   await page.getByRole('button', { name: 'Pause background music', exact: true }).click()
  238 |   const pausedAt = await audio(page).evaluate((element) => {
  239 |     window.__toggleAudio = element
  240 |     return element.currentTime
  241 |   })
  242 |   expect(pausedAt).toBeGreaterThan(.1)
  243 |   await expect(audio(page)).toHaveJSProperty('paused', true)
  244 |   await page.getByRole('button', { name: 'Play background music', exact: true }).click()
  245 |   await expect(audio(page)).toHaveJSProperty('paused', false)
  246 |   await expect.poll(() => audio(page).evaluate((element) => element.currentTime)).toBeGreaterThan(pausedAt)
  247 |   expect(await audio(page).evaluate((element) => element === window.__toggleAudio)).toBe(true)
  248 |   await expect(page.locator('.music-caption')).toHaveText('Sound on')
  249 | })
  250 | 
  251 | test('reduced-motion entry still uses one playable soundtrack without requiring a video', async ({ page }) => {
  252 |   await page.emulateMedia({ reducedMotion: 'reduce' })
  253 |   await fixture(page)
  254 |   await page.goto('/')
  255 |   await expect(intro(page)).toHaveCount(0)
  256 |   await expect(page.locator('video')).toHaveCount(0)
  257 |   await expect(audio(page)).toHaveCount(1)
  258 |   await expect.poll(() => page.evaluate(() => window.__music.calls.length)).toBeGreaterThan(0)
  259 |   await tapIntro(page)
  260 |   await expect(audio(page)).toHaveJSProperty('paused', false)
  261 |   await expect.poll(() => audio(page).evaluate((element) => element.volume)).toBeCloseTo(.35, 2)
  262 | })
  263 | 
```