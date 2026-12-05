import { test, expect } from '@playwright/test'

const site = 'https://murali-archana.vercel.app/'
const image = `${site}images/wedding-preview-v2.jpg`
const title = 'Murali krishnan & Archana | Wedding Invitation · 07 & 08 February 2027'
const description = 'Together with our families, we cordially invite you to celebrate our reception on 7 February and wedding on 8 February 2027 at SSKR Thirumana Mahal, Omalur, Salem, Tamil Nadu.'

test('social crawlers receive complete static metadata and a real 1200 by 630 JPEG', async ({ page, request }) => {
  const response = await request.get('/')
  expect(response.status()).toBe(200)
  const html = await response.text()
  // Crawlers must receive these tags in the server HTML before React runs.
  await page.setContent(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ''))
  await expect(page).toHaveTitle(title)
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    await expect(page.locator(selector)).toHaveAttribute('content', title)
  }
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    await expect(page.locator(selector)).toHaveAttribute('content', description)
  }
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    await expect(page.locator(selector)).toHaveAttribute('content', image)
  }
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', site)
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200')
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630')
  expect(html).not.toContain('/images/wedding-preview.png')
  const asset = await request.get('/images/wedding-preview-v2.jpg')
  expect(asset.status()).toBe(200)
  expect(asset.headers()['content-type']).toMatch(/image\/jpeg/)
  const bytes = await asset.body()
  expect(bytes.subarray(0, 3).toString('hex')).toBe('ffd8ff')
  const dimensions = await page.evaluate(async source => {
    const img = new Image()
    img.src = source
    await img.decode()
    return [img.naturalWidth, img.naturalHeight]
  }, `data:image/jpeg;base64,${bytes.toString('base64')}`)
  expect(dimensions).toEqual([1200, 630])
})
