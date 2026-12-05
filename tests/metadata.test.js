import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import config from '../vite.config.js'
import { wedding } from '../src/config/wedding.js'

test('production metadata uses absolute image and canonical URLs from Vercel', async () => {
  const original = process.env.VERCEL_PROJECT_PRODUCTION_URL
  try {
    process.env.VERCEL_PROJECT_PRODUCTION_URL = 'wedding.example.com'
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
    const result = config.plugins.find((plugin) => plugin.name === 'invitation-social-metadata').transformIndexHtml(html)
    assert.ok(result.includes('property="og:image" content="https://wedding.example.com/images/wedding-preview.png"'))
    assert.ok(result.includes('name="twitter:image" content="https://wedding.example.com/images/wedding-preview.png"'))
    assert.ok(result.includes('rel="canonical" href="https://wedding.example.com"'))
    assert.ok(result.includes(`${wedding.couple.groom} &amp; ${wedding.couple.bride}`))
    assert.ok(!result.includes('localhost'))
  } finally {
    if (original === undefined) delete process.env.VERCEL_PROJECT_PRODUCTION_URL
    else process.env.VERCEL_PROJECT_PRODUCTION_URL = original
  }
})
