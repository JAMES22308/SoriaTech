import { expect, test } from '@playwright/test'

test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('desktop navigation moves between pages and focuses the new heading', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'desktop navigation only')
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main' })
  for (const [label, heading] of [
    ['Services', /Engineering, intelligence/],
    ['Solutions', /Start with the problem/],
    ['Our Work', /Demonstrations/],
    ['Insights', /Practical thinking/],
    ['About', /independent technology partner/],
  ]) {
    await nav.getByRole('link', { name: label }).click()
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toHaveText(heading)
    await expect(h1).toBeFocused()
  }
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Practical thinking/)
})

test('mobile menu opens, traps attention and closes on navigation and Escape', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'mobile menu only')
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Open menu' })
  await toggle.click()
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  const menu = page.getByRole('navigation', { name: 'Mobile' })
  await menu.getByRole('link', { name: 'Solutions' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Start with the problem/)
  await expect(menu).toBeHidden()

  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeHidden()
})

test('the hero calls to action lead to the right pages', async ({ page, isMobile }) => {
  await page.goto('/')
  const hero = page.locator('section[aria-labelledby="hero-title"]')
  await hero.getByRole('link', { name: 'Explore Our Solutions' }).click()
  await expect(page).toHaveURL('/services')
  await page.goto('/')
  await hero.getByRole('link', { name: "Let's Talk" }).click()
  await expect(page).toHaveURL('/contact')
  if (!isMobile) {
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: "Let's Talk" }).click()
    await expect(page).toHaveURL('/contact')
  }
})

test('hero, services, workflow studio and simulation respond to input', async ({ page }) => {
  await page.goto('/')

  // Hero: calls to action are present.
  const hero = page.locator('section[aria-labelledby="hero-title"]')
  await expect(hero.getByRole('link', { name: /Explore Our Solutions/ })).toHaveAttribute(
    'href',
    '/services',
  )
  await expect(hero.getByRole('link', { name: "Let's Talk" })).toHaveAttribute('href', '/contact')
  // With the HeroDashboard visual restored, also check it is labelled simulated:
  // await expect(hero.getByText('Simulated', { exact: true })).toBeVisible()

  // Previous hero (HeroWorkspace) checks, kept for when it's restored. Add
  // `isMobile` back to this test's arguments when uncommenting.
  // // Hero workspace: the view toggle swaps the diagram.
  // const architecture = page.getByRole('button', { name: 'System Architecture' })
  // await architecture.click()
  // await expect(architecture).toHaveAttribute('aria-pressed', 'true')
  // await expect(page.getByText('API Platform').filter({ visible: true }).first()).toBeVisible()
  // if (!isMobile) {
  //   // Desktop tools: zoom updates the readout; telemetry is labelled simulated.
  //   await page
  //     .getByRole('toolbar', { name: 'Workspace tools' })
  //     .getByRole('button', { name: 'Zoom in' })
  //     .click()
  //   await expect(page.getByRole('toolbar', { name: 'Workspace tools' })).toContainText('110%')
  //   await expect(page.getByText(/Simulated: illustrative data/)).toBeVisible()
  // }

  // Services studio: selecting a node updates the inspector.
  const grid = page.locator('section[aria-labelledby="services-title"]')
  await grid
    .getByRole('button', { name: 'Service 6: System Integration' })
    .filter({ visible: true })
    .click()
  await expect(grid.getByText('Inspector · service 06')).toBeVisible()

  // Workflow Studio: hidden on the home page while it's redesigned (see
  // HomePage.jsx). Uncomment together with <WorkflowStudio />.
  // // Workflow Studio: select a node, run the scripted test, demo-only deploy.
  // const studio = page.locator('section[aria-labelledby="studio-title"]')
  // await studio.getByRole('button', { name: /Node 03: Validate fields/ }).click()
  // await expect(studio.getByText('Inspector · node 03')).toBeVisible()
  // await studio.getByRole('button', { name: 'Test run' }).click()
  // await expect(studio.getByText(/Last run · [\d.]+s \(simulated\)/)).toBeVisible({
  //   timeout: 10_000,
  // })
  // await expect(studio.getByText('Totals and dates valid')).toBeVisible()
  // await studio.getByRole('button', { name: 'Deploy' }).click()
  // await expect(studio.getByRole('status')).toContainText('demo only')

  await page.goto('/')
  await grid
    .getByRole('button', { name: 'Service 6: System Integration' })
    .filter({ visible: true })
    .click()
  await grid.getByRole('link', { name: /View service/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page).toHaveURL('/services/system-integration')

  // Solutions: workflow visualiser and document simulation.
  await page.goto('/solutions')
  const auto = page.getByRole('tab', { name: 'Intelligent automation' })
  await auto.click()
  await expect(auto).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('heading', { name: 'Human approval' })).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('tab', { name: 'Manual process' })).toBeFocused()

  await page.getByRole('button', { name: 'Run simulation' }).click()
  await expect(page.getByRole('button', { name: 'Approve record' })).toBeVisible({
    timeout: 10_000,
  })
  await page.getByRole('button', { name: 'Approve record' }).click()
  await expect(
    page.getByText(/Record created in the accounting system \(simulated\)/),
  ).toBeVisible()
})
