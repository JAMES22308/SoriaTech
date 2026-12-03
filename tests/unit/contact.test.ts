import { describe, expect, it, vi } from 'vitest'
import { submitEnquiry } from '@/lib/contact'
import { emptyEnquiry } from '@/lib/validation'

describe('submitEnquiry', () => {
  it('never reports success when no endpoint is configured', async () => {
    const fetcher = vi.fn()
    await expect(submitEnquiry(emptyEnquiry, '', fetcher)).resolves.toEqual({
      status: 'not-configured',
    })
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('reports sent only for a successful response', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }))
    await expect(submitEnquiry(emptyEnquiry, '/api/contact', fetcher)).resolves.toEqual({
      status: 'sent',
    })
    expect(fetcher).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('maps rate limiting and server errors to error states', async () => {
    const limited = vi.fn().mockResolvedValue(new Response('', { status: 429 }))
    expect((await submitEnquiry(emptyEnquiry, '/api', limited)).status).toBe('error')
    const failed = vi.fn().mockResolvedValue(new Response('', { status: 500 }))
    expect((await submitEnquiry(emptyEnquiry, '/api', failed)).status).toBe('error')
  })

  it('handles network failures', async () => {
    const offline = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    const result = await submitEnquiry(emptyEnquiry, '/api', offline)
    expect(result).toEqual({ status: 'error', message: expect.stringMatching(/connection/) })
  })
})
