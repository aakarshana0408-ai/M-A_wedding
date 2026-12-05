import { expect } from '@playwright/test'

/** Section tests enter through the same discreet Skip intro action as guests. */
export async function skipIntro(page, { waitForCrossfade = true } = {}) {
  if (await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)) return
  await page.getByRole('button', { name: 'Skip intro', exact: true }).click()
  if (waitForCrossfade) await expect(page.locator('#wedding-intro')).toHaveCount(0, { timeout: 8000 })
}
