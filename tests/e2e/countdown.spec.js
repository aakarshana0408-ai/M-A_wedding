import { test, expect } from '@playwright/test'

test('the landscape countdown banner is absent and the final Closing section meets the footer', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.countdown-section, .countdown-temple')).toHaveCount(0)
  await expect(page.locator('#save-the-date').getByRole('timer')).toHaveCount(1)
  await expect(page.getByRole('timer')).toHaveCount(1)
  const closing = page.locator('main > section:last-child')
  await expect(closing).toHaveClass(/closing-section/)
  const gap = await closing.evaluate((node) => document.querySelector('.site-footer').getBoundingClientRect().top - node.getBoundingClientRect().bottom)
  expect(gap, 'the footer should follow Closing without a leftover banner gap').toBeCloseTo(0, 0)
})
