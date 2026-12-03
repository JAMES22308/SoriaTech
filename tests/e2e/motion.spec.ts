import { expect, test } from '@playwright/test'

test.use({ reducedMotion: 'reduce' })

test('reduced motion: content is visible immediately and ambient animation stops', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  // Ambient CSS loops collapse to a single, instant iteration.
  const drift = page.locator('.st-drift').first()
  expect(await drift.evaluate((el) => getComputedStyle(el).animationIterationCount)).toBe('1')
  // Background canvases (hero network field + particle wave, CTA network)
  // still render, as single still frames.
  await expect(page.locator('canvas')).toHaveCount(3)

  // Scrolled-to sections are visible without waiting on long transitions.
  await page.getByRole('heading', { name: 'Built on four rules.' }).scrollIntoViewIfNeeded()
  await expect(page.getByRole('heading', { name: 'Built on four rules.' })).toBeVisible()
})

test('no horizontal overflow at common widths', async ({ page }) => {
  for (const width of [375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/solutions', '/contact']) {
      await page.goto(path)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0)
    }
  }
})
