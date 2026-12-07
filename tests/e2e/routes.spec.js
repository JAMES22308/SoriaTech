import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  { path: '/', h1: /^Intelligent technology\.\s*Real business impact\.$/ },
  { path: '/about', h1: /independent technology partner/ },
  { path: '/services', h1: /Engineering, intelligence and automation/ },
  { path: '/services/artificial-intelligence', h1: /Artificial Intelligence/ },
  { path: '/solutions', h1: /Start with the problem/ },
  { path: '/work', h1: /Demonstrations, prototypes and research/ },
  { path: '/work/document-intake-assistant', h1: /Document intake assistant/ },
  { path: '/insights', h1: /Practical thinking/ },
  { path: '/contact', h1: /Let's talk/ },
  { path: '/privacy', h1: /Privacy policy/ },
]

for (const { path, h1 } of pages) {
  test(`${path} renders with metadata, no console errors and no axe violations`, async ({
    page,
  }) => {
    const errors = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(String(e)))

    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1)
    await expect(page).toHaveTitle(/Soria Tech/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`${path === '/' ? '/$' : `${path}$`}`),
    )
    expect(await page.locator('h1').count()).toBe(1)

    // Scroll through so every reveal animation has run before auditing.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 40))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(600)

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('unknown routes show the branded 404 page', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/not part of the system/)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  await page.getByRole('link', { name: 'Back to home' }).click()
  await expect(page).toHaveURL('/')
})

test('unknown service and work slugs show the 404 page', async ({ page }) => {
  await page.goto('/services/unknown')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/not part of the system/)
  await page.goto('/work/unknown')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/not part of the system/)
})

test('robots, sitemap and social image are served', async ({ request }) => {
  expect((await request.get('/robots.txt')).ok()).toBe(true)
  expect(await (await request.get('/sitemap.xml')).text()).toContain(
    '/services/intelligent-automation',
  )
  expect((await request.get('/images/og-image.png')).headers()['content-type']).toContain(
    'image/png',
  )
})
