// Format/size optimization only. Keeps the generated artwork and alpha intact.
import { chromium } from '@playwright/test'
import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const browser = await chromium.launch({ headless: true, ...(existsSync(chrome) ? { executablePath: chrome } : {}) })
try {
  const page = await browser.newPage()
  const requested = process.argv.slice(2)
  for (const name of requested.length ? requested : ['jasmine-corner', 'botanical-corner', 'couple-rear']) {
    const source = await readFile(new URL(`../public/images/hero/${name}.png`, import.meta.url))
    const encoded = await page.evaluate(async ({ base64, maxWidth }) => {
      const image = new Image()
      image.src = `data:image/png;base64,${base64}`
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = Math.min(image.naturalWidth, maxWidth)
      canvas.height = Math.round(canvas.width * image.naturalHeight / image.naturalWidth)
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
      return canvas.toDataURL('image/webp', 0.88).split(',')[1]
    }, { base64: source.toString('base64'), maxWidth: ['couple-rear', 'wedding-background-v2'].includes(name) ? 1200 : 960 })
    const output = Buffer.from(encoded, 'base64')
    await writeFile(new URL(`../public/images/hero/${name}.webp`, import.meta.url), output)
    console.log(`${name}.webp: ${Math.round(output.length / 1024)} KB (optimized WebP; source alpha preserved)`)
  }
} finally { await browser.close() }
