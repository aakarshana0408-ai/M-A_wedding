import { expect } from '@playwright/test'

/** Guests explicitly start the opening, then may use its discreet Skip action. */
export async function skipIntro(page, { waitForCrossfade = true } = {}) {
  const opening = page.locator('#wedding-opening-screen')
  if (await opening.count()) {
    await opening.getByRole('button', { name: 'Play', exact: true }).click()
    await expect(opening).toHaveCount(0, { timeout: 10000 })
  }
  const skip = page.getByRole('button', { name: 'Skip intro', exact: true })
  if (await skip.count()) await skip.click()
  if (waitForCrossfade) await expect(page.locator('#wedding-intro')).toHaveCount(0, { timeout: 8000 })
}
