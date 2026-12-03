/**
 * POST /api/contact: server-side enquiry handler (Vercel Function).
 *
 * NOT ACTIVE until deployed with these environment variables:
 *   RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, CONTACT_ALLOWED_ORIGINS
 * and the frontend's VITE_CONTACT_ENDPOINT set to "/api/contact".
 * See docs/DEPLOYMENT.md#contact-form.
 *
 * Security:
 * - Same validation rules as the browser (src/lib/validation.ts)
 * - Origin allow-list, JSON-only, 16 KB body limit
 * - Honeypot field: bots get a fake success and nothing is sent
 * - Basic per-IP rate limit (in-memory, per instance; use a shared store
 *   such as Upstash Redis for stronger guarantees in production)
 * - Email is sent as plain text only; secrets never reach the browser
 */
import { emptyEnquiry, isSpam, validateEnquiry, type Enquiry } from '../src/lib/validation'

const MAX_BODY_BYTES = 16 * 1024
const RATE_LIMIT = 5 // requests
const RATE_WINDOW_MS = 10 * 60 * 1000 // per 10 minutes
const hits = new Map<string, number[]>()

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > RATE_LIMIT
}

function toEnquiry(raw: unknown): Enquiry {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const str = (k: keyof Enquiry) => (typeof data[k] === 'string' ? (data[k] as string) : '')
  return {
    ...emptyEnquiry,
    name: str('name'),
    business: str('business'),
    email: str('email'),
    service: str('service'),
    budget: str('budget'),
    message: str('message'),
    website: str('website'),
    privacy: data.privacy === true,
  }
}

export async function POST(request: Request): Promise<Response> {
  const env = process.env
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL) {
    return json(503, { error: 'Enquiries are not configured.' })
  }

  const allowed = (env.CONTACT_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
  const origin = request.headers.get('origin') ?? ''
  if (allowed.length && !allowed.includes(origin))
    return json(403, { error: 'Origin not allowed.' })

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json(415, { error: 'Expected JSON.' })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) return json(429, { error: 'Too many requests.' })

  const text = await request.text()
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES)
    return json(413, { error: 'Too large.' })

  let enquiry: Enquiry
  try {
    enquiry = toEnquiry(JSON.parse(text))
  } catch {
    return json(400, { error: 'Invalid JSON.' })
  }

  if (isSpam(enquiry)) return json(200, { ok: true }) // silently drop bots

  const errors = validateEnquiry(enquiry)
  if (Object.values(errors).some(Boolean))
    return json(422, { error: 'Validation failed.', fields: errors })

  const body = [
    `New website enquiry`,
    ``,
    `Name: ${enquiry.name.trim()}`,
    `Business: ${enquiry.business.trim() || '-'}`,
    `Email: ${enquiry.email.trim()}`,
    `Service: ${enquiry.service}`,
    `Budget: ${enquiry.budget || 'Not provided'}`,
    ``,
    enquiry.message.trim(),
  ].join('\n')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: enquiry.email.trim(),
      subject: `Website enquiry: ${enquiry.service} (${enquiry.name.trim().slice(0, 60)})`,
      text: body,
    }),
  })

  if (!response.ok) return json(502, { error: 'Email delivery failed.' })
  return json(200, { ok: true })
}
