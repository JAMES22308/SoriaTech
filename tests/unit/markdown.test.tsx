import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { isSafeUrl, renderMarkdown } from '@/lib/markdown'
import { parseFrontmatter } from '@/lib/frontmatter'

function html(md: string) {
  const { container } = render(<div>{renderMarkdown(md)}</div>)
  return container.firstElementChild!
}

describe('renderMarkdown', () => {
  it('renders headings, paragraphs and lists', () => {
    const el = html('## Title\n\nSome **bold** text.\n\n- one\n- two\n\n1. first')
    expect(el.querySelector('h2')).toHaveTextContent('Title')
    expect(el.querySelector('strong')).toHaveTextContent('bold')
    expect(el.querySelectorAll('ul li')).toHaveLength(2)
    expect(el.querySelectorAll('ol li')).toHaveLength(1)
  })

  it('never renders raw HTML', () => {
    const el = html('<img src=x onerror=alert(1)> <script>alert(1)</script>')
    expect(el.querySelector('img')).toBeNull()
    expect(el.querySelector('script')).toBeNull()
    expect(el.textContent).toContain('<script>')
  })

  it('drops unsafe link protocols', () => {
    const el = html('[click](javascript:alert(1)) and [ok](https://example.com)')
    const links = el.querySelectorAll('a')
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveAttribute('href', 'https://example.com')
    expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('validates URLs', () => {
    expect(isSafeUrl('/about')).toBe(true)
    expect(isSafeUrl('//evil.example')).toBe(false)
    expect(isSafeUrl('data:text/html,hi')).toBe(false)
  })
})

describe('parseFrontmatter', () => {
  it('splits metadata from the body', () => {
    const { data, body } = parseFrontmatter('---\ntitle: "Hello"\ndraft: false\n---\n\nBody text')
    expect(data).toEqual({ title: 'Hello', draft: 'false' })
    expect(body).toBe('Body text')
  })
})
