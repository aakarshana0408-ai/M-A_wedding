# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: celebrations.spec.js >> both separate event invitations fit a phone screen at 375 by 667
- Location: tests\e2e\celebrations.spec.js:59:3

# Error details

```
Error: 08 remains the primary visual highlight above the calligraphic heading

expect(received).toBeGreaterThan(expected)

Expected: > 70.14999999999999
Received:   67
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
            - button "Add wedding reception on FEBRUARY 07 2027 to calendar" [ref=e231] [cursor=pointer]:
              - time [ref=e232]:
                - generic [ref=e233]: FEBRUARY
                - generic [ref=e234]: "07"
                - generic [ref=e235]: "2027"
            - paragraph:
              - generic: 6:00 PM – 9:00 PM IST
            - paragraph:
              - generic: SSKR THIRUMANA MAHALOMALUR
      - region "Our Wedding" [ref=e236]:
        - generic [ref=e237]:
          - generic:
            - paragraph: We invite you to
            - heading "Our Wedding" [level=2]
            - paragraph: ◇ MONDAY ◇
            - button "Add wedding muhurtham on 08 February 2027 to calendar" [ref=e238] [cursor=pointer]:
              - time [ref=e239]:
                - generic [ref=e240]: "08"
                - generic [ref=e241]: FEBRUARY
                - generic [ref=e242]: "2027"
            - paragraph:
              - generic: 6:00 AM – 7:00 AM IST
            - paragraph:
              - generic: SSKR Thirumana MahalOmalur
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
          - timer "64 days, 13 hours, 59 minutes, 45 seconds until the wedding" [ref=e441]:
            - generic [ref=e442]:
              - generic [ref=e443]: "64"
              - generic [ref=e444]: Days
            - generic [ref=e445]:
              - generic [ref=e446]: "13"
              - generic [ref=e447]: Hours
            - generic [ref=e448]:
              - generic [ref=e449]: "59"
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
  45  |   await expect(section.locator('.ce-venue')).toHaveText(event.id === 'reception' ? /SSKR THIRUMANA MAHAL\s*OMALUR/ : /SSKR Thirumana Mahal\s*Omalur/)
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
  71  |         const inkHeight = (node) => {
  72  |           const style = getComputedStyle(node), context = document.createElement('canvas').getContext('2d')
  73  |           context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  74  |           const metrics = context.measureText(node.textContent)
  75  |           return metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
  76  |         }
  77  |         const details = [...element.querySelectorAll('.ce-heading, .ce-invitation-line, .ce-weekday, .ce-time, .ce-venue')].map((node) => ({
  78  |           text: node.textContent, rect: textBounds(node), size: parseFloat(getComputedStyle(node).fontSize), inkHeight: inkHeight(node),
  79  |         }))
  80  |         const dateParts = [...element.querySelector('.ce-date time').children].map((node) => ({
  81  |           text: node.textContent, rect: node.getBoundingClientRect().toJSON(), size: parseFloat(getComputedStyle(node).fontSize), inkHeight: inkHeight(node),
  82  |         }))
  83  |         const heading = element.querySelector('.ce-heading'), style = getComputedStyle(heading)
  84  |         const timingRange = document.createRange(); timingRange.selectNodeContents(element.querySelector('.ce-time span'))
  85  |         return {
  86  |           section: element.getBoundingClientRect().toJSON(), canvas: canvas.toJSON(), details, dateParts,
  87  |           pageWidth: document.documentElement.scrollWidth,
  88  |           preceding: element.previousElementSibling.className, precedingID: element.previousElementSibling.id,
  89  |           precedingBottom: element.previousElementSibling.getBoundingClientRect().bottom,
  90  |           followingID: element.nextElementSibling.id, followingTop: element.nextElementSibling.getBoundingClientRect().top,
  91  |           heading: { size: parseFloat(style.fontSize), font: style.fontFamily, style: style.fontStyle, weight: style.fontWeight, color: style.color,
  92  |             loaded: document.fonts.check(`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, heading.textContent) },
  93  |           timingLines: [...new Set([...timingRange.getClientRects()].map((rect) => Math.round(rect.top)))].length,
  94  |           art: [...element.querySelectorAll('.ce-background img')].map((image) => ({
  95  |             rect: image.getBoundingClientRect().toJSON(), naturalRatio: image.naturalWidth / image.naturalHeight, fit: getComputedStyle(image).objectFit,
  96  |           })),
  97  |         }
  98  |       })
  99  |       expect(layout.pageWidth).toBe(width)
  100 |       expect(layout.section.width).toBeCloseTo(width, 0)
  101 |       expect(layout.section.height, 'each invitation should fit one standard phone screen').toBeLessThanOrEqual(height + 3)
  102 |       expect(layout.section.height).toBeCloseTo(layout.canvas.height, 0)
  103 |       expect(layout.precedingBottom).toBeCloseTo(layout.section.top, 0)
  104 |       expect(layout.followingTop).toBeCloseTo(layout.section.bottom, 0)
  105 |       if (event.id === 'reception') {
  106 |         expect(layout.preceding).toContain('families-section')
  107 |         expect(layout.followingID).toBe('wedding')
  108 |       } else {
  109 |         expect(layout.precedingID).toBe('celebrations')
  110 |         expect(layout.followingID).toBe('venue')
  111 |       }
  112 |       expect(layout.heading.font).toMatch(event.id === 'reception' ? /Cormorant Garamond/i : /Wedding Invitation Script/i)
  113 |       expect(layout.heading.weight).toBe(event.id === 'reception' ? '500' : '400')
  114 |       expect(layout.heading.style).toBe(event.id === 'reception' ? 'italic' : 'normal')
  115 |       expect(layout.heading.loaded).toBe(true)
  116 |       expect(layout.heading.size).toBeGreaterThanOrEqual(24)
  117 |       expect(layout.heading.color).toBe('rgb(120, 14, 24)')
  118 |       expect(layout.timingLines, 'time must stay on one readable line').toBe(1)
  119 |       expect(layout.dateParts).toHaveLength(3)
  120 |       const dominantDay = layout.dateParts.find((part) => part.text === event.dayNumber)
  121 |       expect(dominantDay).toBeTruthy()
  122 |       for (const part of layout.dateParts.filter((item) => item !== dominantDay)) expect(dominantDay.size).toBeGreaterThan(part.size * 2.2)
  123 |       if (event.id === 'reception') {
  124 |         expect(layout.dateParts.map((part) => part.text)).toEqual(['FEBRUARY', '07', '2027'])
  125 |         for (let i = 1; i < layout.dateParts.length; i++) expect(layout.dateParts[i].rect.left).toBeGreaterThanOrEqual(layout.dateParts[i - 1].rect.right)
  126 |         const centers = layout.dateParts.map((part) => (part.rect.top + part.rect.bottom) / 2)
  127 |         expect(Math.max(...centers) - Math.min(...centers)).toBeLessThan(8)
  128 |       } else {
> 129 |         expect(dominantDay.inkHeight, '08 remains the primary visual highlight above the calligraphic heading').toBeGreaterThan(layout.details.find((part) => part.text === event.heading).inkHeight * 1.15)
      |                                                                                                                 ^ Error: 08 remains the primary visual highlight above the calligraphic heading
  130 |         for (const [partIndex, part] of layout.dateParts.entries()) {
  131 |           expect((part.rect.left + part.rect.right) / 2).toBeCloseTo((layout.canvas.left + layout.canvas.right) / 2, 0)
  132 |           if (partIndex) expect(part.rect.top, `${part.text}: date stack overlap`).toBeGreaterThanOrEqual(layout.dateParts[partIndex - 1].rect.bottom - 2)
  133 |         }
  134 |         const contentOrder = [
  135 |           ...layout.details.filter((part) => part.text === 'We invite you to' || part.text === event.heading || part.text === event.day).sort((a, b) => a.rect.top - b.rect.top),
  136 |           ...layout.dateParts,
  137 |           ...layout.details.filter((part) => /AM|SSKR/.test(part.text)).sort((a, b) => a.rect.top - b.rect.top),
  138 |         ]
  139 |         for (let i = 1; i < contentOrder.length; i++) {
  140 |           expect(contentOrder[i].rect.top, `${contentOrder[i - 1].text} and ${contentOrder[i].text} must not overlap`).toBeGreaterThanOrEqual(contentOrder[i - 1].rect.bottom - 2)
  141 |         }
  142 |       }
  143 |       for (const detail of [...layout.details, ...layout.dateParts]) {
  144 |         expect(detail.rect.left, `${detail.text}: left edge`).toBeGreaterThanOrEqual(layout.canvas.left - 1)
  145 |         expect(detail.rect.right, `${detail.text}: right edge`).toBeLessThanOrEqual(layout.canvas.right + 1)
  146 |         expect(detail.rect.top, `${detail.text}: upper edge`).toBeGreaterThanOrEqual(layout.section.top)
  147 |         expect(detail.rect.bottom, `${detail.text}: lower edge`).toBeLessThanOrEqual(layout.section.bottom)
  148 |         if (/AM|PM|SSKR/.test(detail.text)) expect(detail.size, 'timing and venue legibility').toBeGreaterThanOrEqual(12)
  149 |       }
  150 |       for (const art of layout.art) {
  151 |         const ratio = art.rect.width / art.rect.height
  152 |         if (Math.abs(ratio - art.naturalRatio) > .02) expect(['contain', 'cover', 'scale-down']).toContain(art.fit)
  153 |       }
  154 |       await section.screenshot({ path: `artifacts/split-events-${event.id}-${width}x${height}.png` })
  155 |     }
  156 |   })
  157 | }
  158 | 
  159 | test('desktop preserves two centered portrait invitations in the exact existing section position', async ({ page }) => {
  160 |   await page.setViewportSize({ width: 1440, height: 1000 })
  161 |   const sections = await openEvents(page)
  162 |   for (const [index, section] of sections.entries()) {
  163 |     await showSection(section)
  164 |     await artworkLoaded(section)
  165 |     await liveDetails(section, events[index])
  166 |     const canvas = await section.locator('.ce-canvas').boundingBox()
  167 |     expect(canvas.width).toBeLessThanOrEqual(580)
  168 |     expect(canvas.height).toBeGreaterThan(canvas.width)
  169 |     expect(canvas.x + canvas.width / 2).toBeCloseTo(720, 0)
  170 |     await section.screenshot({ path: `artifacts/split-events-${events[index].id}-desktop.png` })
  171 |   }
  172 |   expect(await page.locator('main > section').evaluateAll((nodes) => nodes.map((node) => node.id || (node.classList.contains('families-section') ? 'families' : null)))).toEqual(['home', 'families', 'celebrations', 'wedding', 'venue', 'save-the-date', 'closing'])
  173 |   expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440)
  174 | })
  175 | 
  176 | test('wedding Ganesha remains a separate crisp golden illustration above the live invitation text', async ({ page }) => {
  177 |   await page.setViewportSize({ width: 390, height: 844 })
  178 |   const [, section] = await openEvents(page)
  179 |   await showSection(section)
  180 |   await artworkLoaded(section)
  181 |   const ganesha = section.locator('.ce-ganesha')
  182 |   await expect(ganesha).toHaveCount(1)
  183 |   await expect(ganesha).toBeVisible()
  184 |   await expect(section.locator('.ce-heading')).toHaveText('Our Wedding')
  185 |   const image = ganesha.locator('img')
  186 |   await expect(image).toHaveAttribute('alt', '')
  187 |   const source = await image.getAttribute('src')
  188 |   const png = PNG.sync.read(await (await page.request.get(source)).body())
  189 |   const alpha = [...png.data].filter((_, index) => index % 4 === 3)
  190 |   expect(alpha.filter((value) => value === 0).length, 'the gold artwork has no rectangular baked background').toBeGreaterThan(png.width * png.height * .1)
  191 |   expect(alpha.filter((value) => value > 0).length).toBeGreaterThan(png.width * png.height * .05)
  192 |   const bounds = await image.boundingBox()
  193 |   const invitation = await section.locator('.ce-invitation-line').boundingBox()
  194 |   expect(png.width).toBeGreaterThan(bounds.width * 2)
  195 |   expect(png.height).toBeGreaterThan(bounds.height * 2)
  196 |   expect(bounds.y + bounds.height, 'Ganesha leaves clear space above the invitation line').toBeLessThanOrEqual(invitation.y + 1)
  197 | })
  198 | 
  199 | test('each invitation independently reveals once on scroll without changing its height', async ({ page }) => {
  200 |   // Keep the following invitation below the fold until explicitly scrolled to it.
  201 |   await page.setViewportSize({ width: 320, height: 568 })
  202 |   await page.emulateMedia({ reducedMotion: 'no-preference' })
  203 |   const sections = await openEvents(page)
  204 |   await expect(sections[0]).toHaveAttribute('data-reveal-state', 'waiting')
  205 |   await expect(sections[1]).toHaveAttribute('data-reveal-state', 'waiting')
  206 |   for (const [index, section] of sections.entries()) {
  207 |     const before = await section.boundingBox(), started = Date.now()
  208 |     await showSection(section)
  209 |     await expect(section).toHaveAttribute('data-reveal-state', 'revealing')
  210 |     await artworkLoaded(section)
  211 |     await expect(section).toHaveAttribute('data-reveal-state', 'complete', { timeout: 4500 })
  212 |     expect(Date.now() - started).toBeGreaterThanOrEqual(1200)
  213 |     expect(Date.now() - started).toBeLessThan(4000)
  214 |     const after = await section.boundingBox()
  215 |     expect(after.width).toBeCloseTo(before.width, 0)
  216 |     expect(after.height).toBeCloseTo(before.height, 0)
  217 |     for (const item of await section.locator('[data-ce-reveal]').all()) {
  218 |       await expect(item).toHaveCSS('opacity', '1')
  219 |       await expect(item).toHaveCSS('transform', 'none')
  220 |     }
  221 |     expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running' && !animation.effect?.target?.closest('.ce-petals')).length)).toBe(0)
  222 |     await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  223 |     await showSection(section)
  224 |     await expect(section).toHaveAttribute('data-reveal-state', 'complete')
  225 |     if (index === 0 && test.info().project.name === 'mobile') await expect(sections[1]).toHaveAttribute('data-reveal-state', 'waiting')
  226 |   }
  227 | })
  228 | 
  229 | test('reduced motion shows both finished invitations without animated petals', async ({ page }) => {
```