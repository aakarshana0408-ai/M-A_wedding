import { chromium } from '@playwright/test'
import { readFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { wedding } from '../src/config/wedding.js'

// This social card is live typography and vector stationery ornaments rendered
// locally: no illustration, screenshot of the invitation, or remote assets.
const data = async (path, type) => `data:${type};base64,${(await readFile(new URL(path, import.meta.url))).toString('base64')}`
const serif = await data('../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2', 'font/woff2')
const italic = await data('../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2', 'font/woff2')
const kolam = await data('../public/decorations/kolam.svg', 'image/svg+xml')
const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const output = fileURLToPath(new URL('../public/images/wedding-preview-v2.jpg', import.meta.url))
const browser = await chromium.launch({ headless: true, ...(existsSync(chrome) ? { executablePath: chrome } : {}) })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="UTF-8"><style>
  @font-face{font-family:Stationery;src:url('${serif}') format('woff2');font-style:normal;font-weight:500;font-display:block}
  @font-face{font-family:Stationery;src:url('${italic}') format('woff2');font-style:italic;font-weight:500;font-display:block}
  *{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{position:relative;background:#500719;color:#f5d298;text-align:center;font-family:Stationery,serif;font-weight:500}
  .border{position:absolute;inset:25px;border:1px solid #b68a43a3}
  .border:after{content:'';position:absolute;inset:7px;border:1px solid #b68a4347}
  .corner{position:absolute;width:100px;height:100px;opacity:.17}
  .corner.tl{left:49px;top:49px}.corner.tr{right:49px;top:49px}.corner.bl{left:49px;bottom:49px}.corner.br{right:49px;bottom:49px}
  .monogram{position:absolute;top:49px;left:0;width:100%;font-size:88px;line-height:1;letter-spacing:2px;color:#f8dda8}
  .monogram i{font-size:.76em;font-style:italic;padding:0 4px}
  .top-rule{position:absolute;top:154px;left:436px;width:328px;height:10px;display:flex;align-items:center;gap:13px}
  .top-rule:before,.top-rule:after{content:'';height:1px;flex:1;background:linear-gradient(90deg,transparent,#c79d55)}
  .top-rule:after{transform:rotate(180deg)}.diamond{width:6px;height:6px;border:1px solid #d4ae68;transform:rotate(45deg)}
  .families{position:absolute;top:183px;left:0;width:100%;margin:0;font-size:26px;line-height:1.2;letter-spacing:.7px;color:#e4c185}
  .names{position:absolute;top:236px;left:70px;width:1060px;margin:0;font-size:66px;line-height:1.15;letter-spacing:-.9px;white-space:nowrap;color:#f8dda8}
  .tagline{position:absolute;top:326px;left:0;width:100%;margin:0;font-size:29px;line-height:1.25;font-style:italic;letter-spacing:.2px;color:#dfbc7a}
  .divider{position:absolute;top:383px;left:345px;width:510px;height:34px;color:#c89d50}
  .date{position:absolute;top:440px;left:0;width:100%;margin:0;font-size:36px;line-height:1.2;letter-spacing:1.6px;color:#f0cf94}
  .venue{position:absolute;top:500px;left:0;width:100%;margin:0;font-size:28px;line-height:1.2;letter-spacing:.45px;color:#e2bf7f}
  </style></head><body>
    <div class="border" aria-hidden="true"></div>
    <img class="corner tl" alt="" src="${kolam}"><img class="corner tr" alt="" src="${kolam}">
    <img class="corner bl" alt="" src="${kolam}"><img class="corner br" alt="" src="${kolam}">
    <div class="monogram">M <i>&amp;</i> A</div>
    <div class="top-rule" aria-hidden="true"><span class="diamond"></span></div>
    <p class="families">Together with our families</p>
    <h1 class="names">${escape(wedding.couple.groom)} &amp; ${escape(wedding.couple.bride)}</h1>
    <p class="tagline">Two hearts. One beautiful beginning.</p>
    <svg class="divider" viewBox="0 0 510 34" fill="none" aria-hidden="true">
      <defs><linearGradient id="rule"><stop stop-color="#c89d50" stop-opacity="0"/><stop offset="1" stop-color="#d8af65"/></linearGradient></defs>
      <path d="M0 17h215" stroke="url(#rule)"/><path d="M0 17h215" stroke="url(#rule)" transform="translate(510 0) scale(-1 1)"/>
      <g stroke="currentColor" stroke-width="1.35" stroke-linejoin="round">
        <path d="M255 30c-10-8-13-18 0-28 13 10 10 20 0 28Z"/>
        <path d="M255 30c-16-1-25-9-24-22 14 1 24 10 24 22Zm0 0c16-1 25-9 24-22-14 1-24 10-24 22Z"/>
        <path d="M255 30c-18 5-30-1-36-13 17-3 30 1 36 13Zm0 0c18 5 30-1 36-13-17-3-30 1-36 13Z"/>
      </g><path d="m207 17 4-3 4 3-4 3Zm88 0 4-3 4 3-4 3Z" fill="currentColor"/>
    </svg>
    <p class="date">07 &amp; 08 February 2027</p>
    <p class="venue">SSKR Thirumana Mahal, Omalur</p>
  </body></html>`)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((image) => image.decode()))
    const names = document.querySelector('.names')
    if (names.scrollWidth > names.clientWidth) throw new Error('Social preview names exceed the card width')
  })
  await mkdir(new URL('../public/images/', import.meta.url), { recursive: true })
  await page.screenshot({ path: output, type: 'jpeg', quality: 96 })
  console.log('Created public/images/wedding-preview-v2.jpg (1200 × 630)')
} finally { await browser.close() }
