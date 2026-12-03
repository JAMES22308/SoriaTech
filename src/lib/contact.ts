import { site } from '@/config/site'
import type { Enquiry } from './validation'

export type SubmitResult =
  { status: 'sent' } | { status: 'not-configured' } | { status: 'error'; message: string }

/**
 * Sends an enquiry to the configured server endpoint.
 *
 * If no endpoint is configured we never pretend the message was sent:
 * the caller shows an honest "not connected yet" state instead.
 */
export async function submitEnquiry(
  enquiry: Enquiry,
  endpoint: string = site.contactEndpoint,
  fetcher: typeof fetch = fetch,
): Promise<SubmitResult> {
  if (!endpoint) return { status: 'not-configured' }

  try {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enquiry),
    })

    if (response.ok) return { status: 'sent' }
    if (response.status === 429)
      return {
        status: 'error',
        message: 'Too many enquiries were sent recently. Please try again later.',
      }
    if (response.status === 422)
      return {
        status: 'error',
        message: 'Some details could not be accepted. Please check the form.',
      }
    return {
      status: 'error',
      message: 'Something went wrong on our side. Please try again shortly.',
    }
  } catch {
    return {
      status: 'error',
      message: 'We could not reach the server. Please check your connection and try again.',
    }
  }
}
