# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: music.spec.js >> manual mute remains respected by later intro taps, transitions, scrolling and clicks
- Location: tests\e2e\music.spec.js:210:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('#wedding-intro')
Expected: 0
Received: 1
Timeout:  3000ms

Call log:
  - Expect "toHaveCount" locator('#wedding-intro') with timeout 3000ms
  - waiting for locator('#wedding-intro')
    9 × locator resolved to 1 element
      - unexpected value "1"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - link "Skip to invitation" [ref=e4]:
      - /url: "#main-content"
    - main [ref=e5]:
      - region "Murali krishnan & Archana" [ref=e6]:
        - generic [ref=e7]:
          - group "With divine blessings of Shiva and Parvati, Ganesha, and Murugan" [ref=e8]
          - img "Murali krishnan and Archana's custom intertwined gold MA monogram" [ref=e117]
          - generic [ref=e118]:
            - paragraph [ref=e119]: THE WEDDING OF
            - heading "Murali krishnan & Archana" [level=1] [ref=e120]:
              - generic [ref=e121]: Murali krishnan
              - generic [ref=e123]: "&"
              - generic [ref=e124]: Archana
          - generic [ref=e126]:
            - time [ref=e127]:
              - generic [ref=e128]: Monday, 08 February 2027
              - generic [aria-hidden] [ref=e129]: Monday
              - generic [aria-hidden] [ref=e130]:
                - generic [ref=e131]: Feb
                - generic [ref=e135]: "08"
                - generic [ref=e139]: "2027"
            - paragraph [ref=e144]: Omalur, Tamil Nadu
          - generic [ref=e145]:
            - img "A Tamil bride in a golden silk saree and jasmine braid and a groom in an ivory veshti seated together, viewed from behind." [ref=e148]
            - button "Continue to invitation"
      - region "Together with our Families" [ref=e149]:
        - generic [ref=e151]:
          - paragraph [ref=e156]: A UNION OF HEARTS & FAMILIES
          - heading "Together with our Families" [level=2] [ref=e162]:
            - generic [ref=e163]: Together with
            - generic [ref=e164]:
              - text: our
              - emphasis [ref=e165]: Families
          - paragraph [ref=e171]: With the blessings of our parents, we warmly invite you to celebrate our wedding.
          - group "GROOM'S FAMILY" [ref=e172]:
            - paragraph [ref=e173]:
              - generic [ref=e176]: GROOM'S FAMILY
            - heading "V. Gnanavel & S. Usharani" [level=3] [ref=e179]:
              - generic [ref=e180]: V. Gnanavel
              - generic [ref=e181]: "&"
              - generic [ref=e182]: S. Usharani
            - paragraph [ref=e183]:
              - generic [ref=e187]: Salem
          - group "BRIDE'S FAMILY" [ref=e195]:
            - paragraph [ref=e196]:
              - generic [ref=e199]: BRIDE'S FAMILY
            - heading "T. Jaysankar & J. Jaya" [level=3] [ref=e202]:
              - generic [ref=e203]: T. Jaysankar
              - generic [ref=e204]: "&"
              - generic [ref=e205]: J. Jaya
            - paragraph [ref=e206]:
              - generic [ref=e210]: Coimbatore
          - paragraph [ref=e218]: Your presence is our happiness.
      - region "Our Reception" [ref=e226]:
        - generic [ref=e227]:
          - generic:
            - heading "Our Reception" [level=2]
            - paragraph: SUNDAY
            - button "Add wedding reception on FEBRUARY 07 2027 to calendar" [ref=e228] [cursor=pointer]:
              - time [ref=e229]:
                - generic [ref=e230]: FEBRUARY
                - generic [ref=e231]: "07"
                - generic [ref=e232]: "2027"
            - paragraph:
              - generic: 6:00 PM – 9:00 PM IST
            - paragraph:
              - generic: SSKR THIRUMANA MAHALOMALUR
      - region "Our Wedding" [ref=e233]:
        - generic [ref=e234]:
          - generic:
            - paragraph: We invite you to
            - heading "Our Wedding" [level=2]
            - paragraph: ◇ MONDAY ◇
            - button "Add wedding muhurtham on 08 February 2027 to calendar" [ref=e235] [cursor=pointer]:
              - time [ref=e236]:
                - generic [ref=e237]: "08"
                - generic [ref=e238]: FEBRUARY
                - generic [ref=e239]: "2027"
            - paragraph:
              - generic: 6:00 AM – 7:00 AM IST
            - paragraph:
              - generic: SSKR Thirumana MahalOmalur
      - region "Venue" [ref=e240]:
        - generic [ref=e242]:
          - heading [level=2] [ref=e243]:
            - emphasis [ref=e244]: Venue
          - heading "SSKR Thirumana Mahal" [level=3] [ref=e296]
          - generic [ref=e297]:
            - generic [ref=e298]: Velagoundan Pudhur, Omalur,
            - generic [ref=e299]: Omalur–Tharamangalam Main Road,
            - generic [ref=e300]: Salem, Tamil Nadu.
          - link "Scan or Tap for Directions — open venue location in Google Maps" [ref=e302]:
            - /url: https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur
            - img "Google Maps location for SSKR Thirumana Mahal" [ref=e305]
            - generic [ref=e308]: Scan or Tap for Directions
          - paragraph [ref=e309]: We look forward to celebrating with you.
      - region "Save the Date" [ref=e317]:
        - generic [ref=e319]:
          - heading "Save the Date" [level=2] [ref=e321]
          - heading "February 2027" [level=3] [ref=e329]
          - table "February 2027" [ref=e330]:
            - rowgroup [ref=e331]:
              - row [ref=e332]:
                - columnheader "Sunday" [ref=e333]: S
                - columnheader "Monday" [ref=e334]: M
                - columnheader "Tuesday" [ref=e335]: T
                - columnheader "Wednesday" [ref=e336]: W
                - columnheader "Thursday" [ref=e337]: T
                - columnheader "Friday" [ref=e338]: F
                - columnheader "Saturday" [ref=e339]: S
            - rowgroup [ref=e340]:
              - row [ref=e341]:
                - cell [ref=e342]
                - cell [ref=e343]:
                  - time [ref=e344]: "1"
                - cell [ref=e345]:
                  - time [ref=e346]: "2"
                - cell [ref=e347]:
                  - time [ref=e348]: "3"
                - cell [ref=e349]:
                  - time [ref=e350]: "4"
                - cell [ref=e351]:
                  - time [ref=e352]: "5"
                - cell [ref=e353]:
                  - time [ref=e354]: "6"
              - row [ref=e355]:
                - cell [ref=e356]:
                  - time [ref=e360]: "7"
                - cell [ref=e361]:
                  - button "Add 8 February 2027 wedding to your calendar" [ref=e362] [cursor=pointer]:
                    - time [ref=e365]: "8"
                - cell [ref=e366]:
                  - time [ref=e367]: "9"
                - cell [ref=e368]:
                  - time [ref=e369]: "10"
                - cell [ref=e370]:
                  - time [ref=e371]: "11"
                - cell [ref=e372]:
                  - time [ref=e373]: "12"
                - cell [ref=e374]:
                  - time [ref=e375]: "13"
              - row [ref=e376]:
                - cell [ref=e377]:
                  - time [ref=e378]: "14"
                - cell [ref=e379]:
                  - time [ref=e380]: "15"
                - cell [ref=e381]:
                  - time [ref=e382]: "16"
                - cell [ref=e383]:
                  - time [ref=e384]: "17"
                - cell [ref=e385]:
                  - time [ref=e386]: "18"
                - cell [ref=e387]:
                  - time [ref=e388]: "19"
                - cell [ref=e389]:
                  - time [ref=e390]: "20"
              - row [ref=e391]:
                - cell [ref=e392]:
                  - time [ref=e393]: "21"
                - cell [ref=e394]:
                  - time [ref=e395]: "22"
                - cell [ref=e396]:
                  - time [ref=e397]: "23"
                - cell [ref=e398]:
                  - time [ref=e399]: "24"
                - cell [ref=e400]:
                  - time [ref=e401]: "25"
                - cell [ref=e402]:
                  - time [ref=e403]: "26"
                - cell [ref=e404]:
                  - time [ref=e405]: "27"
              - row [ref=e406]:
                - cell [ref=e407]:
                  - time [ref=e408]: "28"
                - cell [ref=e409]
                - cell [ref=e410]
                - cell [ref=e411]
                - cell [ref=e412]
                - cell [ref=e413]
                - cell [ref=e414]
          - timer "64 days, 13 hours, 41 minutes, 41 seconds until the wedding" [ref=e438]:
            - generic [ref=e439]:
              - generic [ref=e440]: "64"
              - generic [ref=e441]: Days
            - generic [ref=e442]:
              - generic [ref=e443]: "13"
              - generic [ref=e444]: Hours
            - generic [ref=e445]:
              - generic [ref=e446]: "41"
              - generic [ref=e447]: Minutes
            - generic [ref=e448]:
              - generic [ref=e449]: "41"
              - generic [ref=e450]: Seconds
      - region "Come for the celebration." [ref=e458]:
        - generic [ref=e460]:
          - paragraph [ref=e461]: இனிய திருமண நல்வாழ்த்துக்கள்
          - paragraph [ref=e462]: A DAY TO CHERISH, WITH YOU
          - heading "Come for the celebration." [level=2] [ref=e463]
          - paragraph [ref=e464]: Stay in our memories.
          - paragraph [ref=e465]: Your presence and blessings will make our special day even more memorable. We look forward to celebrating with you.
          - paragraph [ref=e466]: With love,
          - paragraph [ref=e467]: Murali krishnan
          - paragraph [ref=e468]: "&"
          - paragraph [ref=e469]: Archana
          - paragraph [ref=e470]: With best compliments from friends and relatives.
    - contentinfo "Wedding invitation footer" [ref=e471]:
      - generic [ref=e472]:
        - generic [ref=e473]:
          - link "M and A — back to invitation" [ref=e474]:
            - /url: "#home"
            - text: M & A M & A
          - generic [ref=e478]:
            - paragraph [ref=e479]: 08 FEBRUARY 2027
            - paragraph [ref=e480]:
              - generic [ref=e481]: Made with love.
        - button "Share invitation" [ref=e488] [cursor=pointer]
  - status
  - generic [ref=e496]:
    - button "Play background music" [ref=e497] [cursor=pointer]
    - generic [ref=e501]: Sound off
```

# Test source

```ts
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
> 220 |   await expect(intro(page)).toHaveCount(0, { timeout: 3000 })
      |                             ^ Error: expect(locator).toHaveCount(expected) failed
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