import { describe, expect, it } from 'vitest'
import { emptyEnquiry, isSpam, validateEnquiry, type Enquiry } from '@/lib/validation'

const valid: Enquiry = {
  ...emptyEnquiry,
  name: 'Aroha Smith',
  email: 'aroha@example.co.nz',
  service: 'Intelligent Business Automation',
  message: 'We would like to automate our invoice processing workflow.',
  privacy: true,
}

describe('validateEnquiry', () => {
  it('accepts a complete enquiry', () => {
    expect(validateEnquiry(valid)).toEqual({})
  })

  it('requires name, email, service, message and privacy consent', () => {
    const errors = validateEnquiry(emptyEnquiry)
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'privacy', 'service'])
  })

  it('rejects malformed email addresses', () => {
    expect(validateEnquiry({ ...valid, email: 'not-an-email' }).email).toMatch(/valid email/)
    expect(validateEnquiry({ ...valid, email: 'a@b' }).email).toBeDefined()
  })

  it('rejects a service or budget that is not in the list', () => {
    expect(validateEnquiry({ ...valid, service: 'Hacking' }).service).toBeDefined()
    expect(validateEnquiry({ ...valid, budget: '$1' }).budget).toBeDefined()
  })

  it('accepts an empty optional budget', () => {
    expect(validateEnquiry({ ...valid, budget: '' }).budget).toBeUndefined()
  })

  it('enforces message length limits', () => {
    expect(validateEnquiry({ ...valid, message: 'Too short' }).message).toMatch(/more detail/)
    expect(validateEnquiry({ ...valid, message: 'x'.repeat(4001) }).message).toMatch(/under/)
  })

  it('treats whitespace-only fields as empty', () => {
    expect(validateEnquiry({ ...valid, name: '   ' }).name).toBeDefined()
  })
})

describe('isSpam', () => {
  it('flags submissions where the honeypot is filled', () => {
    expect(isSpam({ website: 'http://spam.example' })).toBe(true)
    expect(isSpam({ website: '' })).toBe(false)
  })
})
