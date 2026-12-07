/**
 * Talks to /api/chat and streams the reply text as it arrives.
 *
 * Resolves to:
 *   { status: 'ok' }       the reply streamed in through onText
 *   { status: 'offline' }  the assistant isn't deployed/configured here
 *   { status: 'busy' }     rate limited
 *   { status: 'error' }    anything else (network, server error)
 */
export const CHAT_ENDPOINT = '/api/chat'

export async function streamChat({ messages, page, onText, signal }) {
  let response
  try {
    response = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page,
        messages: messages.map(({ role, content }) => ({ role, content })),
      }),
      signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    return { status: 'error' }
  }

  // 404/405: no function deployed (e.g. static preview). 503: no API key yet.
  if ([404, 405, 503].includes(response.status)) return { status: 'offline' }
  if (response.status === 429) return { status: 'busy' }
  const type = response.headers.get('content-type') ?? ''
  if (!response.ok || !response.body || !type.startsWith('text/plain')) return { status: 'error' }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let text = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    text += decoder.decode(value, { stream: true })
    onText(text)
  }
  text += decoder.decode()
  onText(text)
  return text.trim() ? { status: 'ok' } : { status: 'error' }
}
