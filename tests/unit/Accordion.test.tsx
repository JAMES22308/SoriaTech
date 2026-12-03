import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Accordion } from '@/components/ui/Accordion'

const items = [
  { question: 'First question?', answer: 'First answer.' },
  { question: 'Second question?', answer: 'Second answer.' },
]

describe('Accordion', () => {
  it('opens the first item and toggles with aria-expanded', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)
    const first = screen.getByRole('button', { name: 'First question?' })
    const second = screen.getByRole('button', { name: 'Second question?' })
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(second).toHaveAttribute('aria-expanded', 'false')

    await user.click(second)
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(await screen.findByRole('region', { name: 'Second question?' })).toHaveTextContent(
      'Second answer.',
    )
  })

  it('is keyboard operable', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)
    await user.tab()
    await user.tab()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: 'Second question?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })
})
