import { expect, test } from '@playwright/test'

test('contact form validates and never fakes a successful send', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByLabel('Full name')).toBeFocused()
  await expect(page.getByText('Please enter your full name.')).toBeVisible()
  await expect(page.getByText('Please confirm you have read the privacy policy.')).toBeVisible()

  await page.getByLabel('Full name').fill('Aroha Smith')
  await page.getByLabel('Email address').fill('aroha@example')
  await page.getByLabel('Service of interest').selectOption('Intelligent Business Automation')
  await page.getByLabel('Project description').fill('We would like to automate invoice processing.')
  await page.getByRole('checkbox', { name: /privacy policy/ }).check()
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByText(/valid email address/)).toBeVisible()

  await page.getByLabel('Email address').fill('aroha@example.co.nz')
  await page.getByRole('button', { name: 'Send enquiry' }).click()

  // No endpoint is configured in this build: the visitor must be told honestly.
  await expect(page.getByRole('alert')).toContainText('has not been sent')
  await expect(page.getByLabel('Full name')).toHaveValue('Aroha Smith')
})

// The genuine-success path is covered by tests/unit/ContactForm.test.tsx,
// because this build has no endpoint configured (by design).
