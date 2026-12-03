import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { ContactForm } from '@/features/contact/ContactForm'
import type { SubmitResult } from '@/lib/contact'

function setup(result: SubmitResult) {
  const submit = vi.fn().mockResolvedValue(result)
  render(
    <MemoryRouter>
      <ContactForm submit={submit} />
    </MemoryRouter>,
  )
  return { submit, user: userEvent.setup() }
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Full name'), 'Aroha Smith')
  await user.type(screen.getByLabelText('Email address'), 'aroha@example.co.nz')
  await user.selectOptions(
    screen.getByLabelText('Service of interest'),
    'Artificial Intelligence Solutions',
  )
  await user.type(
    screen.getByLabelText('Project description'),
    'We want a knowledge assistant for our team.',
  )
  await user.click(screen.getByRole('checkbox', { name: /privacy policy/i }))
}

describe('ContactForm', () => {
  it('shows accessible errors and focuses the first invalid field', async () => {
    const { submit, user } = setup({ status: 'sent' })
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(submit).not.toHaveBeenCalled()
    const name = screen.getByLabelText('Full name')
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveAccessibleDescription(/full name/i)
    expect(name).toHaveFocus()
  })

  it('shows the success state only after a genuine send', async () => {
    const { submit, user } = setup({ status: 'sent' })
    await fillValid(user)
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(submit).toHaveBeenCalledOnce()
    expect(await screen.findByText(/your enquiry has been sent/i)).toBeInTheDocument()
  })

  it('tells the visitor honestly when enquiries are not connected', async () => {
    const { user } = setup({ status: 'not-configured' })
    await fillValid(user)
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/has not been sent/i)
    expect(screen.queryByText(/has been sent\./i)).not.toBeInTheDocument()
    // Details are kept so nothing is lost.
    expect(screen.getByLabelText('Full name')).toHaveValue('Aroha Smith')
  })

  it('shows server errors', async () => {
    const { user } = setup({ status: 'error', message: 'Something went wrong on our side.' })
    await fillValid(user)
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/something went wrong/i)
  })
})
