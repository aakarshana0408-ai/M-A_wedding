import { chromium } from '@playwright/test'
import { readFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { wedding } from '../src/config/wedding.js'

const data = async (path, type) => `data:${type};base64,${(await readFile(new URL(path, import.meta.url))).toString('base64')}`
const serif = await data('../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2', 'font/woff2')
const sans = await data('../node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff2', 'font/woff2')
const couple = await data('../public/illustrations/wedding-couple.svg', 'image/svg+xml')
const thoranam = await data('../public/decorations/thoranam.svg', 'image/svg+xml')
const kolam = await data('../public/decorations/kolam.svg', 'image/svg+xml')
const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const browser = await chromium.launch({ headless: true, ...(existsSync(chrome) ? { executablePath: chrome } : {}) })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.setContent(`<!doctype html><html><head><style>
  @font-face{font-family:Serif;src:url('${serif}')}@font-face{font-family:Sans;src:url('${sans}')}
  *{box-sizing:border-box}body{margin:0;background:#fff8e7;color:#641e2b;width:1200px;height:630px;overflow:hidden;font-family:Sans}
  .border{position:absolute;inset:20px;border:1px solid #c5a059}.border:after{content:'';position:absolute;inset:6px;border:1px solid #c5a05960}.leaf{position:absolute;top:10px;left:15px;width:1170px;height:100px}.copy{position:absolute;left:80px;top:142px;width:650px;text-align:center}.label{font-size:12px;letter-spacing:3px;color:#947438}.names{font:84px/.94 Serif;margin:25px 0 20px;letter-spacing:-3px}.names i{display:block;color:#b38c45;font-size:48px;line-height:1.1}.tagline{font:italic 23px Serif;color:#93733d}.date{margin-top:26px;font-size:17px;letter-spacing:3px}.venue{margin-top:13px;font-size:14px;color:#7e6245}.arch{position:absolute;right:65px;top:116px;width:325px;height:455px;border-radius:180px 180px 0 0;background:#eee0c6;border:1px solid #c5a05970}.arch:after{content:'';position:absolute;inset:10px;border:1px solid #c5a05960;border-radius:inherit}.couple{position:absolute;bottom:0;left:-35px;width:390px;height:440px}.kolam{position:absolute;width:105px;height:105px;opacity:.3;right:175px;top:120px}.footer{position:absolute;bottom:36px;left:80px;width:650px;text-align:center;font-size:11px;color:#93733d;letter-spacing:1px}
  </style></head><body><div class="border"></div><img class="leaf" src="${thoranam}"/><div class="copy"><div class="label">WITH OUR FAMILIES, WE INVITE YOU</div><div class="names">${escape(wedding.couple.groom)}<i>&</i>${escape(wedding.couple.bride)}</div><div class="tagline">Two hearts. One beautiful beginning.</div><div class="date">${escape(wedding.dateLabel.toUpperCase())}</div><div class="venue">${escape(wedding.venue.name)} · Omalur</div></div><div class="arch"><img class="kolam" src="${kolam}"/><img class="couple" src="${couple}"/></div><div class="footer">RECEPTION · 7 FEBRUARY &nbsp; | &nbsp; WEDDING · 8 FEBRUARY 2027</div></body></html>`)
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((image) => image.decode())) })
  await mkdir(new URL('../public/images/', import.meta.url), { recursive: true })
  await page.screenshot({ path: fileURLToPath(new URL('../public/images/wedding-preview.png', import.meta.url)) })
  console.log('Created public/images/wedding-preview.png (1200 × 630)')
} finally { await browser.close() }
