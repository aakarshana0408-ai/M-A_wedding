# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: wedding.spec.js >> names, symbols and date remain inside the frame at every supported width
- Location: tests\e2e\wedding.spec.js:60:1

# Error details

```
Error: .oh-date right at 320px

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 320
Received:    323.578125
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
      - region "The wedding celebrations" [ref=e229]:
        - heading "The wedding celebrations" [level=2] [ref=e230]
        - generic [ref=e232]:
          - group "OUR RECEPTION":
            - heading "OUR RECEPTION" [level=3]
            - generic:
              - paragraph: ◆ SUNDAY ◆
              - button "Add wedding reception on 07 February 2027 to calendar" [ref=e233] [cursor=pointer]:
                - time [ref=e234]: 07 FEBRUARY 2027
              - paragraph:
                - generic: 6:00 PM – 9:00 PM IST
          - group "OUR WEDDING":
            - heading "OUR WEDDING" [level=3]
            - generic:
              - paragraph: ◆ MONDAY ◆
              - button "Add wedding muhurtham on 08 February 2027 to calendar" [ref=e243] [cursor=pointer]:
                - time [ref=e244]:
                  - generic [ref=e245]: "08"
                  - generic [ref=e246]: FEBRUARY
                  - generic [ref=e247]: "2027"
              - paragraph:
                - generic: 6:00 AM – 7:00 AM IST
      - region "Venue" [ref=e256]:
        - generic [ref=e258]:
          - heading [level=2] [ref=e259]:
            - emphasis [ref=e260]: Venue
          - heading "SSKR Thirumana Mahal" [level=3] [ref=e312]
          - generic [ref=e313]:
            - generic [ref=e314]: Velagoundan Pudhur, Omalur,
            - generic [ref=e315]: Omalur–Tharamangalam Main Road,
            - generic [ref=e316]: Salem, Tamil Nadu.
          - link "Scan or Tap for Directions — open venue location in Google Maps" [ref=e318] [cursor=pointer]:
            - /url: https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur
            - img "Google Maps location for SSKR Thirumana Mahal" [ref=e321]
            - generic [ref=e324]: Scan or Tap for Directions
          - paragraph [ref=e325]: We look forward to celebrating with you.
      - region "Save the Date" [ref=e333]:
        - generic [ref=e335]:
          - heading "Save the Date" [level=2] [ref=e337]
          - heading "February 2027" [level=3] [ref=e345]
          - table "February 2027" [ref=e346]:
            - rowgroup [ref=e347]:
              - row [ref=e348]:
                - columnheader "Sunday" [ref=e349]: S
                - columnheader "Monday" [ref=e350]: M
                - columnheader "Tuesday" [ref=e351]: T
                - columnheader "Wednesday" [ref=e352]: W
                - columnheader "Thursday" [ref=e353]: T
                - columnheader "Friday" [ref=e354]: F
                - columnheader "Saturday" [ref=e355]: S
            - rowgroup [ref=e356]:
              - row [ref=e357]:
                - cell [ref=e358]
                - cell [ref=e359]:
                  - time [ref=e360]: "1"
                - cell [ref=e361]:
                  - time [ref=e362]: "2"
                - cell [ref=e363]:
                  - time [ref=e364]: "3"
                - cell [ref=e365]:
                  - time [ref=e366]: "4"
                - cell [ref=e367]:
                  - time [ref=e368]: "5"
                - cell [ref=e369]:
                  - time [ref=e370]: "6"
              - row [ref=e371]:
                - cell [ref=e372]:
                  - time [ref=e376]: "7"
                - cell [ref=e377]:
                  - button "Add 8 February 2027 wedding to your calendar" [ref=e378] [cursor=pointer]:
                    - time [ref=e381]: "8"
                - cell [ref=e382]:
                  - time [ref=e383]: "9"
                - cell [ref=e384]:
                  - time [ref=e385]: "10"
                - cell [ref=e386]:
                  - time [ref=e387]: "11"
                - cell [ref=e388]:
                  - time [ref=e389]: "12"
                - cell [ref=e390]:
                  - time [ref=e391]: "13"
              - row [ref=e392]:
                - cell [ref=e393]:
                  - time [ref=e394]: "14"
                - cell [ref=e395]:
                  - time [ref=e396]: "15"
                - cell [ref=e397]:
                  - time [ref=e398]: "16"
                - cell [ref=e399]:
                  - time [ref=e400]: "17"
                - cell [ref=e401]:
                  - time [ref=e402]: "18"
                - cell [ref=e403]:
                  - time [ref=e404]: "19"
                - cell [ref=e405]:
                  - time [ref=e406]: "20"
              - row [ref=e407]:
                - cell [ref=e408]:
                  - time [ref=e409]: "21"
                - cell [ref=e410]:
                  - time [ref=e411]: "22"
                - cell [ref=e412]:
                  - time [ref=e413]: "23"
                - cell [ref=e414]:
                  - time [ref=e415]: "24"
                - cell [ref=e416]:
                  - time [ref=e417]: "25"
                - cell [ref=e418]:
                  - time [ref=e419]: "26"
                - cell [ref=e420]:
                  - time [ref=e421]: "27"
              - row [ref=e422]:
                - cell [ref=e423]:
                  - time [ref=e424]: "28"
                - cell [ref=e425]
                - cell [ref=e426]
                - cell [ref=e427]
                - cell [ref=e428]
                - cell [ref=e429]
                - cell [ref=e430]
          - timer "64 days, 19 hours, 9 minutes, 29 seconds until the wedding" [ref=e454]:
            - generic [ref=e455]:
              - generic [ref=e456]: "64"
              - generic [ref=e457]: Days
            - generic [ref=e458]:
              - generic [ref=e459]: "19"
              - generic [ref=e460]: Hours
            - generic [ref=e461]:
              - generic [ref=e462]: "09"
              - generic [ref=e463]: Minutes
            - generic [ref=e464]:
              - generic [ref=e465]: "29"
              - generic [ref=e466]: Seconds
      - region "Come for the celebration." [ref=e474]:
        - generic [ref=e476]:
          - paragraph [ref=e477]: இனிய திருமண நல்வாழ்த்துக்கள்
          - paragraph [ref=e478]: A DAY TO CHERISH, WITH YOU
          - heading "Come for the celebration." [level=2] [ref=e479]
          - paragraph [ref=e480]: Stay in our memories.
          - paragraph [ref=e481]: Your presence and blessings will make our special day even more memorable. We look forward to celebrating with you.
          - paragraph [ref=e482]: With love,
          - paragraph [ref=e483]: Murali krishnan
          - paragraph [ref=e484]: "&"
          - paragraph [ref=e485]: Archana
          - paragraph [ref=e486]: With best compliments from friends and relatives.
    - contentinfo "Wedding invitation footer" [ref=e487]:
      - generic [ref=e488]:
        - generic [ref=e489]:
          - link "M and A — back to invitation" [ref=e490] [cursor=pointer]:
            - /url: "#home"
            - text: M & A
          - generic [ref=e494]:
            - paragraph [ref=e495]: 08 FEBRUARY 2027
            - paragraph [ref=e496]:
              - generic [ref=e497]: Made with love.
        - button "Share invitation" [ref=e506] [cursor=pointer]
  - status
  - generic [ref=e514]:
    - button "Play background music" [ref=e515] [cursor=pointer]
    - generic [ref=e519]: Sound off
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test'
  2   | import { readFile } from 'node:fs/promises'
  3   | import AxeBuilder from '@axe-core/playwright'
  4   | import { wedding } from '../../src/config/wedding.js'
  5   | import { skipIntro } from './invitation-setup'
  6   | 
  7   | const seriousFindings = (report) => report.violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => ({ id: v.id, nodes: v.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))
  8   | async function open(page) {
  9   |   await page.goto('/')
  10  |   await skipIntro(page)
  11  |   await expect(page.locator('.oh-hero')).toBeVisible()
  12  |   await expect(page.locator('#hero-title')).toContainText('Murali krishnan')
  13  |   await expect(page.locator('#hero-title')).toContainText('Archana')
  14  | }
  15  | async function share(page) {
  16  |   await page.locator('.footer-share').scrollIntoViewIfNeeded()
  17  |   await page.locator('.footer-share').click()
  18  | }
  19  | 
  20  | test('portrait hero replaces the gate, loads its artwork, and preserves the lower sections', async ({ page }, info) => {
  21  |   const errors = []
  22  |   page.on('pageerror', (error) => errors.push(error.message))
  23  |   await open(page)
  24  |   await expect(page.getByRole('button', { name: 'Open Invitation', exact: true })).toHaveCount(0)
  25  |   await expect(page.locator('.site-header')).toHaveCount(0)
  26  |   await expect(page.locator('main > section')).toHaveCount(6)
  27  |   await expect(page.locator('#couple, .couple-section')).toHaveCount(0)
  28  |   await expect(page.getByRole('heading', { name: 'Meet the couple', exact: true })).toHaveCount(0)
  29  |   await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  30  |   await expect(page.locator('.oh-blessings-heading, .oh-deity-names')).toHaveCount(0)
  31  |   const composition = await page.locator('.oh-hero').evaluate((hero) => {
  32  |     const monogram = hero.querySelector('.oh-monogram').getBoundingClientRect()
  33  |     const symbols = hero.querySelector('.oh-divine-symbols').getBoundingClientRect()
  34  |     const heading = hero.querySelector('.oh-wedding-heading').getBoundingClientRect()
  35  |     return { centerOffset: Math.abs((monogram.left + monogram.right) / 2 - innerWidth / 2), symbolsBottom: symbols.bottom, monogramTop: monogram.top, monogramBottom: monogram.bottom, headingTop: heading.top }
  36  |   })
  37  |   expect(composition.centerOffset).toBeLessThan(2)
  38  |   expect(composition.monogramBottom).toBeLessThanOrEqual(composition.headingTop)
  39  |   expect(composition.symbolsBottom).toBeLessThanOrEqual(composition.monogramTop)
  40  |   await expect(page.locator('.oh-welcome, .oh-golden-divider, .oh-beginning, .oh-tagline, .oh-date-badge, .oh-name-flourishes')).toHaveCount(0)
  41  |   await expect(page.locator('.oh-wedding-heading')).toHaveText('THE WEDDING OF')
  42  |   for (const title of ['Together with our families', 'The wedding celebrations', '^Venue$']) await expect(page.getByRole('heading', { name: new RegExp(title, 'i') })).toBeVisible()
  43  |   for (const image of await page.locator('img').all()) {
  44  |     // Reduced motion hides decorative petals; their assets should still decode.
  45  |     if (await image.isVisible()) await image.scrollIntoViewIfNeeded()
  46  |     await expect.poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true)
  47  |   }
  48  |   await page.evaluate(() => window.scrollTo(0, 0))
  49  |   await page.evaluate(() => document.fonts.ready)
  50  |   await page.screenshot({ path: info.outputPath('invitation-hero.png') })
  51  |   await page.locator('.oh-canvas').screenshot({ path: info.outputPath('portrait-invitation.png') })
  52  |   await page.locator('#celebrations').scrollIntoViewIfNeeded()
  53  |   await page.screenshot({ path: info.outputPath('unchanged-celebrations.png') })
  54  |   await expect(page.locator('.music-button')).toBeEnabled()
  55  |   await expect(page.locator('audio')).toHaveCount(1)
  56  |   await expect(page.locator('audio')).toHaveAttribute('src', '/audio/wedding-music.mp3')
  57  |   expect(errors).toEqual([])
  58  | })
  59  | 
  60  | test('names, symbols and date remain inside the frame at every supported width', async ({ page }) => {
  61  |   await open(page)
  62  |   await page.evaluate(() => document.fonts.ready)
  63  |   for (const width of [320, 375, 390, 600, 768, 1024, 1440]) {
  64  |     await page.setViewportSize({ width, height: 900 })
  65  |     await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth > innerWidth), { message: `horizontal overflow at ${width}px` }).toBe(false)
  66  |     for (const selector of ['.oh-groom', '.oh-bride', '.oh-date', '.oh-location']) {
  67  |       const bounds = await page.locator(selector).evaluate((element) => {
  68  |         const range = document.createRange(); range.selectNodeContents(element)
  69  |         const rect = range.getBoundingClientRect()
  70  |         return { left: rect.left, right: rect.right }
  71  |       })
  72  |       expect(bounds.left, `${selector} left at ${width}px`).toBeGreaterThanOrEqual(0)
> 73  |       expect(bounds.right, `${selector} right at ${width}px`).toBeLessThanOrEqual(width)
      |                                                               ^ Error: .oh-date right at 320px
  74  |     }
  75  |   }
  76  | })
  77  | 
  78  | test('calendar downloads preserve event times and Maps uses the configured venue destination', async ({ page }) => {
  79  |   await open(page)
  80  |   for (const [id, start, end] of [['reception', '20270207T123000Z', '20270207T153000Z'], ['wedding', '20270208T003000Z', '20270208T013000Z']]) {
  81  |     const downloadPromise = page.waitForEvent('download')
  82  |     await page.locator(`.event-${id} .event-calendar`).click()
  83  |     const download = await downloadPromise
  84  |     expect(download.suggestedFilename()).toBe(`${id}.ics`)
  85  |     const content = await readFile(await download.path(), 'utf8')
  86  |     expect(content).toContain(`DTSTART:${start}\r\n`)
  87  |     expect(content).toContain(`DTEND:${end}\r\n`)
  88  |   }
  89  |   const link = page.getByRole('link', { name: /Scan or Tap for Directions.*Google Maps/i })
  90  |   await expect(link).toHaveAttribute('href', wedding.venue.mapsUrl)
  91  |   await expect(link).toHaveAttribute('target', '_blank')
  92  | })
  93  | 
  94  | test('footer sharing copies the live URL and offers an accessible manual fallback', async ({ page }) => {
  95  |   await page.addInitScript(() => {
  96  |     Object.defineProperty(navigator, 'share', { configurable: true, value: undefined })
  97  |     Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copiedInvitation = text } } })
  98  |   })
  99  |   await open(page)
  100 |   await share(page)
  101 |   await expect.poll(() => page.evaluate(() => window.copiedInvitation)).toBe('http://127.0.0.1:5173/')
  102 |   await expect(page.getByRole('status')).toContainText('Invitation link copied')
  103 |   await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }); document.execCommand = () => false })
  104 |   await share(page)
  105 |   await expect(page.getByRole('dialog')).toBeVisible()
  106 |   await expect(page.getByRole('textbox')).toBeFocused()
  107 |   await page.getByRole('button', { name: 'Done', exact: true }).focus()
  108 |   await page.keyboard.press('Tab')
  109 |   await expect(page.getByRole('button', { name: 'Close share invitation' })).toBeFocused()
  110 |   await page.keyboard.press('Escape')
  111 |   await expect(page.getByRole('dialog')).toHaveCount(0)
  112 |   await expect(page.locator('.footer-share')).toBeFocused()
  113 | })
  114 | 
  115 | test('coordinated opening finishes once and does not restart when scrolling', async ({ page }) => {
  116 |   await page.emulateMedia({ reducedMotion: 'no-preference' })
  117 |   await open(page)
  118 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'false')
  119 |   await expect(page.getByRole('button', { name: 'Continue to invitation' })).toHaveAttribute('tabindex', '-1')
  120 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true', { timeout: 10000 })
  121 |   await expect(page.locator('.oh-groom')).toHaveCSS('opacity', '1')
  122 |   await expect(page.locator('.oh-bride')).toHaveCSS('opacity', '1')
  123 |   await expect(page.getByRole('button', { name: 'Continue to invitation' })).toBeVisible()
  124 |   const petals = page.locator('.oh-falling-petals')
  125 |   await expect(petals).toBeVisible()
  126 |   await expect(petals).toHaveAttribute('aria-hidden', 'true')
  127 |   await expect(petals).toHaveCSS('pointer-events', 'none')
  128 |   await expect(petals).toHaveCSS('overflow', 'clip')
  129 |   const petal = petals.locator('span').first()
  130 |   const initialTransform = await petal.evaluate((element) => getComputedStyle(element).transform)
  131 |   await expect.poll(() => petal.evaluate((element) => getComputedStyle(element).transform)).not.toBe(initialTransform)
  132 |   await page.locator('#venue').scrollIntoViewIfNeeded()
  133 |   await page.locator('.oh-names').scrollIntoViewIfNeeded()
  134 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
  135 |   await expect(page.locator('.oh-couple-layer')).toHaveCSS('opacity', '1')
  136 | })
  137 | 
  138 | test('interrupted animations recover into the readable finished invitation', async ({ page }) => {
  139 |   await page.emulateMedia({ reducedMotion: 'no-preference' })
  140 |   await open(page)
  141 |   await page.locator('.oh-hero').evaluate((hero) => hero.getAnimations({ subtree: true }).forEach((animation) => animation.cancel()))
  142 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true', { timeout: 10000 })
  143 |   for (const selector of ['.oh-groom', '.oh-bride', '.oh-date', '.oh-location', '.oh-couple-layer']) await expect(page.locator(selector)).toHaveCSS('opacity', '1')
  144 |   await expect(page.locator('.oh-ornamental-frame')).toHaveCSS('opacity', '1')
  145 | })
  146 | 
  147 | test('native sharing receives the live URL and cancellation stays quiet', async ({ page }) => {
  148 |   await page.addInitScript(() => { navigator.share = async (payload) => { window.sharedInvitation = payload } })
  149 |   await open(page)
  150 |   await share(page)
  151 |   await expect.poll(() => page.evaluate(() => window.sharedInvitation?.url)).toBe('http://127.0.0.1:5173/')
  152 |   await page.evaluate(() => { navigator.share = async () => { throw new DOMException('Cancelled', 'AbortError') } })
  153 |   await share(page)
  154 |   await expect(page.getByRole('dialog')).toHaveCount(0)
  155 | })
  156 | 
  157 | test('IST countdown stops at zero and reduced motion reveals the hero immediately', async ({ page }) => {
  158 |   await page.clock.setFixedTime(new Date('2027-02-07T06:00:00+05:30'))
  159 |   await open(page)
  160 |   await expect(page.locator('.oh-hero')).toHaveAttribute('data-reveal-complete', 'true')
  161 |   await expect(page.locator('.oh-groom')).toHaveCSS('opacity', '1')
  162 |   await expect(page.locator('.oh-falling-petals')).toBeHidden()
  163 |   await expect(page.locator('.oh-falling-petals span').first()).toHaveCSS('animation-name', 'none')
  164 |   await expect(page.locator('#save-the-date .sd-value')).toHaveText(['01', '00', '00', '00'])
  165 |   await page.clock.setFixedTime(new Date('2027-02-08T07:00:00+05:30'))
  166 |   await expect(page.locator('#save-the-date .sd-value')).toHaveText(['00', '00', '00', '00'])
  167 |   await expect(page.getByRole('heading', { name: 'Save the Date', exact: true })).toBeVisible()
  168 | })
  169 | 
  170 | test('revised invitation has no serious accessibility violations', async ({ page }) => {
  171 |   await open(page)
  172 |   expect(seriousFindings(await new AxeBuilder({ page }).analyze())).toEqual([])
  173 | })
```