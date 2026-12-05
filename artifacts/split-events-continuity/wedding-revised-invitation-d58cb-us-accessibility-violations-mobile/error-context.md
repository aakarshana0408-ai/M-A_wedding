# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: wedding.spec.js >> revised invitation has no serious accessibility violations
- Location: tests\e2e\wedding.spec.js:172:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 28

- Array []
+ Array [
+   Object {
+     "id": "label-content-name-mismatch",
+     "nodes": Array [
+       Object {
+         "summary": "Fix any of the following:
+   Text inside the element is not included in the accessible name",
+         "target": Array [
+           ".ce-reception-date",
+         ],
+       },
+       Object {
+         "summary": "Fix any of the following:
+   Text inside the element is not included in the accessible name",
+         "target": Array [
+           ".ce-wedding-date",
+         ],
+       },
+       Object {
+         "summary": "Fix any of the following:
+   Text inside the element is not included in the accessible name",
+         "target": Array [
+           ".ft-initials",
+         ],
+       },
+     ],
+   },
+ ]
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - link "Skip to invitation" [ref=e4] [cursor=pointer]:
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
            - button "Continue to invitation" [ref=e149] [cursor=pointer]
      - region "Together with our Families" [ref=e152]:
        - generic [ref=e154]:
          - paragraph [ref=e159]: A UNION OF HEARTS & FAMILIES
          - heading "Together with our Families" [level=2] [ref=e165]:
            - generic [ref=e166]: Together with
            - generic [ref=e167]:
              - text: our
              - emphasis [ref=e168]: Families
          - paragraph [ref=e174]: With the blessings of our parents, we warmly invite you to celebrate our wedding.
          - group "GROOM'S FAMILY" [ref=e175]:
            - paragraph [ref=e176]:
              - generic [ref=e179]: GROOM'S FAMILY
            - heading "V. Gnanavel & S. Usharani" [level=3] [ref=e182]:
              - generic [ref=e183]: V. Gnanavel
              - generic [ref=e184]: "&"
              - generic [ref=e185]: S. Usharani
            - paragraph [ref=e186]:
              - generic [ref=e190]: Salem
          - group "BRIDE'S FAMILY" [ref=e198]:
            - paragraph [ref=e199]:
              - generic [ref=e202]: BRIDE'S FAMILY
            - heading "T. Jaysankar & J. Jaya" [level=3] [ref=e205]:
              - generic [ref=e206]: T. Jaysankar
              - generic [ref=e207]: "&"
              - generic [ref=e208]: J. Jaya
            - paragraph [ref=e209]:
              - generic [ref=e213]: Coimbatore
          - paragraph [ref=e221]: Your presence is our happiness.
      - region "Our Reception" [ref=e229]:
        - generic [ref=e230]:
          - generic:
            - heading "Our Reception" [level=2]
            - paragraph: SUNDAY
            - button "Add wedding reception on 07 February 2027 to calendar" [ref=e231] [cursor=pointer]:
              - time [ref=e232]:
                - generic [ref=e233]: FEBRUARY
                - generic [ref=e234]: "07"
                - generic [ref=e235]: "2027"
            - paragraph:
              - generic: 6:00 PM – 9:00 PM IST
            - paragraph:
              - generic: SSKR THIRUMANA MAHALOMALUR
      - region "OUR WEDDING" [ref=e236]:
        - generic [ref=e237]:
          - generic:
            - paragraph: We invite you to
            - heading "OUR WEDDING" [level=2]
            - paragraph: ◆ MONDAY ◆
            - button "Add wedding muhurtham on 08 February 2027 to calendar" [ref=e238] [cursor=pointer]:
              - time [ref=e239]:
                - generic [ref=e240]: "08"
                - generic [ref=e241]: FEBRUARY
                - generic [ref=e242]: "2027"
            - paragraph:
              - generic: 6:00 AM – 7:00 AM IST
            - paragraph:
              - generic: SSKR THIRUMANA MAHALOMALUR
      - region "Venue" [ref=e243]:
        - generic [ref=e245]:
          - heading [level=2] [ref=e246]:
            - emphasis [ref=e247]: Venue
          - heading "SSKR Thirumana Mahal" [level=3] [ref=e299]
          - generic [ref=e300]:
            - generic [ref=e301]: Velagoundan Pudhur, Omalur,
            - generic [ref=e302]: Omalur–Tharamangalam Main Road,
            - generic [ref=e303]: Salem, Tamil Nadu.
          - link "Scan or Tap for Directions — open venue location in Google Maps" [ref=e305] [cursor=pointer]:
            - /url: https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur
            - img "Google Maps location for SSKR Thirumana Mahal" [ref=e308]
            - generic [ref=e311]: Scan or Tap for Directions
          - paragraph [ref=e312]: We look forward to celebrating with you.
      - region "Save the Date" [ref=e320]:
        - generic [ref=e322]:
          - heading "Save the Date" [level=2] [ref=e324]
          - heading "February 2027" [level=3] [ref=e332]
          - table "February 2027" [ref=e333]:
            - rowgroup [ref=e334]:
              - row [ref=e335]:
                - columnheader "Sunday" [ref=e336]: S
                - columnheader "Monday" [ref=e337]: M
                - columnheader "Tuesday" [ref=e338]: T
                - columnheader "Wednesday" [ref=e339]: W
                - columnheader "Thursday" [ref=e340]: T
                - columnheader "Friday" [ref=e341]: F
                - columnheader "Saturday" [ref=e342]: S
            - rowgroup [ref=e343]:
              - row [ref=e344]:
                - cell [ref=e345]
                - cell [ref=e346]:
                  - time [ref=e347]: "1"
                - cell [ref=e348]:
                  - time [ref=e349]: "2"
                - cell [ref=e350]:
                  - time [ref=e351]: "3"
                - cell [ref=e352]:
                  - time [ref=e353]: "4"
                - cell [ref=e354]:
                  - time [ref=e355]: "5"
                - cell [ref=e356]:
                  - time [ref=e357]: "6"
              - row [ref=e358]:
                - cell [ref=e359]:
                  - time [ref=e363]: "7"
                - cell [ref=e364]:
                  - button "Add 8 February 2027 wedding to your calendar" [ref=e365] [cursor=pointer]:
                    - time [ref=e368]: "8"
                - cell [ref=e369]:
                  - time [ref=e370]: "9"
                - cell [ref=e371]:
                  - time [ref=e372]: "10"
                - cell [ref=e373]:
                  - time [ref=e374]: "11"
                - cell [ref=e375]:
                  - time [ref=e376]: "12"
                - cell [ref=e377]:
                  - time [ref=e378]: "13"
              - row [ref=e379]:
                - cell [ref=e380]:
                  - time [ref=e381]: "14"
                - cell [ref=e382]:
                  - time [ref=e383]: "15"
                - cell [ref=e384]:
                  - time [ref=e385]: "16"
                - cell [ref=e386]:
                  - time [ref=e387]: "17"
                - cell [ref=e388]:
                  - time [ref=e389]: "18"
                - cell [ref=e390]:
                  - time [ref=e391]: "19"
                - cell [ref=e392]:
                  - time [ref=e393]: "20"
              - row [ref=e394]:
                - cell [ref=e395]:
                  - time [ref=e396]: "21"
                - cell [ref=e397]:
                  - time [ref=e398]: "22"
                - cell [ref=e399]:
                  - time [ref=e400]: "23"
                - cell [ref=e401]:
                  - time [ref=e402]: "24"
                - cell [ref=e403]:
                  - time [ref=e404]: "25"
                - cell [ref=e405]:
                  - time [ref=e406]: "26"
                - cell [ref=e407]:
                  - time [ref=e408]: "27"
              - row [ref=e409]:
                - cell [ref=e410]:
                  - time [ref=e411]: "28"
                - cell [ref=e412]
                - cell [ref=e413]
                - cell [ref=e414]
                - cell [ref=e415]
                - cell [ref=e416]
                - cell [ref=e417]
          - timer "64 days, 18 hours, 15 minutes, 45 seconds until the wedding" [ref=e441]:
            - generic [ref=e442]:
              - generic [ref=e443]: "64"
              - generic [ref=e444]: Days
            - generic [ref=e445]:
              - generic [ref=e446]: "18"
              - generic [ref=e447]: Hours
            - generic [ref=e448]:
              - generic [ref=e449]: "15"
              - generic [ref=e450]: Minutes
            - generic [ref=e451]:
              - generic [ref=e452]: "45"
              - generic [ref=e453]: Seconds
      - region "Come for the celebration." [ref=e461]:
        - generic [ref=e463]:
          - paragraph [ref=e464]: இனிய திருமண நல்வாழ்த்துக்கள்
          - paragraph [ref=e465]: A DAY TO CHERISH, WITH YOU
          - heading "Come for the celebration." [level=2] [ref=e466]
          - paragraph [ref=e467]: Stay in our memories.
          - paragraph [ref=e468]: Your presence and blessings will make our special day even more memorable. We look forward to celebrating with you.
          - paragraph [ref=e469]: With love,
          - paragraph [ref=e470]: Murali krishnan
          - paragraph [ref=e471]: "&"
          - paragraph [ref=e472]: Archana
          - paragraph [ref=e473]: With best compliments from friends and relatives.
    - contentinfo "Wedding invitation footer" [ref=e474]:
      - generic [ref=e475]:
        - generic [ref=e476]:
          - link "M and A — back to invitation" [ref=e477] [cursor=pointer]:
            - /url: "#home"
            - text: M & A
          - generic [ref=e481]:
            - paragraph [ref=e482]: 08 FEBRUARY 2027
            - paragraph [ref=e483]:
              - generic [ref=e484]: Made with love.
        - button "Share invitation" [ref=e493] [cursor=pointer]
  - status
  - generic [ref=e501]:
    - button "Play background music" [ref=e502] [cursor=pointer]
    - generic [ref=e506]: Sound off
```

# Test source

```ts
  74  |       expect(bounds.left, `${selector} left at ${width}px`).toBeGreaterThanOrEqual(0)
  75  |       expect(bounds.right, `${selector} right at ${width}px`).toBeLessThanOrEqual(width)
  76  |     }
  77  |   }
  78  | })
  79  | 
  80  | test('calendar downloads preserve event times and Maps uses the configured venue destination', async ({ page }) => {
  81  |   await open(page)
  82  |   for (const [id, start, end] of [['reception', '20270207T123000Z', '20270207T153000Z'], ['wedding', '20270208T003000Z', '20270208T013000Z']]) {
  83  |     const downloadPromise = page.waitForEvent('download')
  84  |     await page.locator(`[data-event="${id}"] .event-calendar`).click()
  85  |     const download = await downloadPromise
  86  |     expect(download.suggestedFilename()).toBe(`${id}.ics`)
  87  |     const content = await readFile(await download.path(), 'utf8')
  88  |     expect(content).toContain(`DTSTART:${start}\r\n`)
  89  |     expect(content).toContain(`DTEND:${end}\r\n`)
  90  |   }
  91  |   const link = page.getByRole('link', { name: /Scan or Tap for Directions.*Google Maps/i })
  92  |   await expect(link).toHaveAttribute('href', wedding.venue.mapsUrl)
  93  |   await expect(link).toHaveAttribute('target', '_blank')
  94  | })
  95  | 
  96  | test('footer sharing copies the live URL and offers an accessible manual fallback', async ({ page }) => {
  97  |   await page.addInitScript(() => {
  98  |     Object.defineProperty(navigator, 'share', { configurable: true, value: undefined })
  99  |     Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copiedInvitation = text } } })
  100 |   })
  101 |   await open(page)
  102 |   await share(page)
  103 |   await expect.poll(() => page.evaluate(() => window.copiedInvitation)).toBe('http://127.0.0.1:5173/')
  104 |   await expect(page.getByRole('status')).toContainText('Invitation link copied')
  105 |   await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }); document.execCommand = () => false })
  106 |   await share(page)
  107 |   await expect(page.getByRole('dialog')).toBeVisible()
  108 |   await expect(page.getByRole('textbox')).toBeFocused()
  109 |   await page.getByRole('button', { name: 'Done', exact: true }).focus()
  110 |   await page.keyboard.press('Tab')
  111 |   await expect(page.getByRole('button', { name: 'Close share invitation' })).toBeFocused()
  112 |   await page.keyboard.press('Escape')
  113 |   await expect(page.getByRole('dialog')).toHaveCount(0)
  114 |   await expect(page.locator('.footer-share')).toBeFocused()
  115 | })
  116 | 
  117 | test('coordinated opening finishes once and does not restart when scrolling', async ({ page }) => {
  118 |   await page.emulateMedia({ reducedMotion: 'no-preference' })
  119 |   await open(page)
  120 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'false')
  121 |   await expect(page.getByRole('button', { name: 'Continue to invitation' })).toHaveAttribute('tabindex', '-1')
  122 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true', { timeout: 10000 })
  123 |   await expect(page.locator('.oh-groom')).toHaveCSS('opacity', '1')
  124 |   await expect(page.locator('.oh-bride')).toHaveCSS('opacity', '1')
  125 |   await expect(page.getByRole('button', { name: 'Continue to invitation' })).toBeVisible()
  126 |   const petals = page.locator('.oh-falling-petals')
  127 |   await expect(petals).toBeVisible()
  128 |   await expect(petals).toHaveAttribute('aria-hidden', 'true')
  129 |   await expect(petals).toHaveCSS('pointer-events', 'none')
  130 |   await expect(petals).toHaveCSS('overflow', 'clip')
  131 |   const petal = petals.locator('span').first()
  132 |   const initialTransform = await petal.evaluate((element) => getComputedStyle(element).transform)
  133 |   await expect.poll(() => petal.evaluate((element) => getComputedStyle(element).transform)).not.toBe(initialTransform)
  134 |   await page.locator('#venue').scrollIntoViewIfNeeded()
  135 |   await page.locator('.oh-names').scrollIntoViewIfNeeded()
  136 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
  137 |   await expect(page.locator('.oh-couple-layer')).toHaveCSS('opacity', '1')
  138 | })
  139 | 
  140 | test('interrupted animations recover into the readable finished invitation', async ({ page }) => {
  141 |   await page.emulateMedia({ reducedMotion: 'no-preference' })
  142 |   await open(page)
  143 |   await page.locator('.oh-hero').evaluate((hero) => hero.getAnimations({ subtree: true }).forEach((animation) => animation.cancel()))
  144 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true', { timeout: 10000 })
  145 |   for (const selector of ['.oh-groom', '.oh-bride', '.oh-date', '.oh-location', '.oh-couple-layer']) await expect(page.locator(selector)).toHaveCSS('opacity', '1')
  146 |   await expect(page.locator('.oh-ornamental-frame')).toHaveCSS('opacity', '1')
  147 | })
  148 | 
  149 | test('native sharing receives the live URL and cancellation stays quiet', async ({ page }) => {
  150 |   await page.addInitScript(() => { navigator.share = async (payload) => { window.sharedInvitation = payload } })
  151 |   await open(page)
  152 |   await share(page)
  153 |   await expect.poll(() => page.evaluate(() => window.sharedInvitation?.url)).toBe('http://127.0.0.1:5173/')
  154 |   await page.evaluate(() => { navigator.share = async () => { throw new DOMException('Cancelled', 'AbortError') } })
  155 |   await share(page)
  156 |   await expect(page.getByRole('dialog')).toHaveCount(0)
  157 | })
  158 | 
  159 | test('IST countdown stops at zero and reduced motion reveals the hero immediately', async ({ page }) => {
  160 |   await page.clock.setFixedTime(new Date('2027-02-07T06:00:00+05:30'))
  161 |   await open(page)
  162 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
  163 |   await expect(page.locator('.oh-groom')).toHaveCSS('opacity', '1')
  164 |   await expect(page.locator('.oh-falling-petals')).toBeHidden()
  165 |   await expect(page.locator('.oh-falling-petals span').first()).toHaveCSS('animation-name', 'none')
  166 |   await expect(page.locator('#save-the-date .sd-value')).toHaveText(['01', '00', '00', '00'])
  167 |   await page.clock.setFixedTime(new Date('2027-02-08T07:00:00+05:30'))
  168 |   await expect(page.locator('#save-the-date .sd-value')).toHaveText(['00', '00', '00', '00'])
  169 |   await expect(page.getByRole('heading', { name: 'Save the Date', exact: true })).toBeVisible()
  170 | })
  171 | 
  172 | test('revised invitation has no serious accessibility violations', async ({ page }) => {
  173 |   await open(page)
> 174 |   expect(seriousFindings(await new AxeBuilder({ page }).analyze())).toEqual([])
      |                                                                     ^ Error: expect(received).toEqual(expected) // deep equality
  175 | })
  176 | 
```