import { expect, test } from '@playwright/test'

test('chat assistant streams a reply and links to the right page', async ({ page }) => {
  let request
  await page.route('**/api/chat', async (route) => {
    request = route.request().postDataJSON()
    await route.fulfill({
      status: 200,
      contentType: 'text/plain; charset=utf-8',
      body: 'That sounds like **Intelligent Business Automation**.\n\n- [Intelligent Business Automation](/services/intelligent-automation)\n- [Elsewhere](https://example.com)',
    })
  })

  await page.goto('/services')
  await page.getByRole('button', { name: 'Chat with us' }).click()
  const chat = page.getByRole('dialog', { name: 'Chat with Soria Tech' })
  await expect(chat.getByLabel('Your question')).toBeFocused()

  await chat.getByLabel('Your question').fill('Can you automate our invoicing?')
  await chat.getByRole('button', { name: 'Send' }).click()

  const log = chat.getByRole('log')
  await expect(log.getByRole('link', { name: 'Intelligent Business Automation' })).toBeVisible()
  // Only pages on this site become links.
  await expect(log.getByRole('link', { name: 'Elsewhere' })).toHaveCount(0)
  expect(request.page).toBe('/services')
  expect(request.messages.at(-1)).toEqual({
    role: 'user',
    content: 'Can you automate our invoicing?',
  })

  await log.getByRole('link', { name: 'Intelligent Business Automation' }).click()
  await expect(page).toHaveURL(/\/services\/intelligent-automation$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    /Intelligent Business Automation/,
  )
})

test('chat falls back to the offline page finder when the assistant is unavailable', async ({
  page,
}) => {
  await page.route('**/api/chat', (route) => route.fulfill({ status: 503, body: '{}' }))
  await page.goto('/')
  await page.getByRole('button', { name: 'Chat with us' }).click()
  const chat = page.getByRole('dialog', { name: 'Chat with Soria Tech' })
  await chat.getByRole('button', { name: 'How do I get a quote?' }).click()
  const log = chat.getByRole('log')
  // A real answer (how pricing works), not just a list of pages, plus a link to Contact.
  await expect(log).toContainText('proposal with scope and cost')
  await expect(log.locator('a[href="/contact"]').first()).toBeVisible()
  await expect(chat.getByText('Quick answers', { exact: true })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(chat).toBeHidden()
  await expect(page.getByRole('button', { name: 'Chat with us' })).toBeFocused()
})
