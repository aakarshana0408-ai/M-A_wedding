import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import config from '../vite.config.js'
import { wedding } from '../src/config/wedding.js'

const canonicalUrl = 'https://murali-archana.vercel.app/'
const previewUrl = `${canonicalUrl}images/wedding-preview-v2.jpg`
const title = 'Murali krishnan & Archana | Wedding Invitation · 07 & 08 February 2027'
const description = 'Together with our families, we cordially invite you to celebrate our reception on 7 February and wedding on 8 February 2027 at SSKR Thirumana Mahal, Omalur, Salem, Tamil Nadu.'
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<')
const metadata = (html, key) => {
  const match = html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))
  return match ? decode(match[1]) : undefined
}

function verifyMetadata(html) {
  assert.equal(decode(html.match(/<title>(.*?)<\/title>/)[1]), title)
  for (const key of ['og:title', 'twitter:title']) assert.equal(metadata(html, key), title)
  for (const key of ['description', 'og:description', 'twitter:description']) assert.equal(metadata(html, key), description)
  for (const key of ['og:image', 'twitter:image']) assert.equal(metadata(html, key), previewUrl)
  assert.equal(metadata(html, 'og:image:width'), '1200')
  assert.equal(metadata(html, 'og:image:height'), '630')
  assert.equal(metadata(html, 'twitter:card'), 'summary_large_image')
  assert.equal(metadata(html, 'og:url'), canonicalUrl)
  assert.ok(html.includes(`rel="canonical" href="${canonicalUrl}"`))
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1)
  assert.equal((html.match(/property="og:url"/g) || []).length, 1)
  assert.ok(!html.includes('/images/wedding-preview.png'))
  assert.ok(!html.includes('localhost'))
}

test('the HTML source has the exact public wedding title, descriptions and new landscape preview', async () => {
  verifyMetadata(await readFile(new URL('../index.html', import.meta.url), 'utf8'))
  assert.equal(wedding.site.url, canonicalUrl)
  assert.equal(wedding.site.title, title)
  assert.equal(wedding.site.description, description)
  assert.equal(wedding.assets.preview, '/images/wedding-preview-v2.jpg')
})

test('the production metadata transform preserves the canonical invitation URL even on preview deployments', async () => {
  const originalProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const originalPreview = process.env.VERCEL_URL
  try {
    process.env.VERCEL_PROJECT_PRODUCTION_URL = 'a-different-production.example.com'
    process.env.VERCEL_URL = 'temporary-preview.example.com'
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
    const result = config.plugins.find((plugin) => plugin.name === 'invitation-social-metadata').transformIndexHtml(html)
    verifyMetadata(result)
    assert.ok(!result.includes('temporary-preview.example.com'))
    assert.ok(!result.includes('a-different-production.example.com'))
  } finally {
    if (originalProduction === undefined) delete process.env.VERCEL_PROJECT_PRODUCTION_URL
    else process.env.VERCEL_PROJECT_PRODUCTION_URL = originalProduction
    if (originalPreview === undefined) delete process.env.VERCEL_URL
    else process.env.VERCEL_URL = originalPreview
  }
})
