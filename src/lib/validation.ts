/**
 * Contact enquiry validation, shared by the browser form and the
 * server function (api/contact.ts) so both apply the same rules.
 */

export const serviceOptions = [
  'Custom Software Development',
  'Artificial Intelligence Solutions',
  'Intelligent Business Automation',
  'Technology Consulting',
  'Digital Transformation',
  'System Integration',
  'Not sure yet',
] as const

export const budgetOptions = [
  'Prefer not to say',
  'Under $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  'Over $100,000',
] as const

export interface Enquiry {
  name: string
  business: string
  email: string
  service: string
  budget: string
  message: string
  privacy: boolean
  /** Honeypot: real visitors never fill this in. */
  website: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const LIMITS = {
  name: 100,
  business: 120,
  email: 254,
  message: 4000,
  messageMin: 20,
} as const

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const emptyEnquiry: Enquiry = {
  name: '',
  business: '',
  email: '',
  service: '',
  budget: '',
  message: '',
  privacy: false,
  website: '',
}

export function validateEnquiry(input: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()

  if (!name) errors.name = 'Please enter your full name.'
  else if (name.length > LIMITS.name)
    errors.name = `Please keep your name under ${LIMITS.name} characters.`

  if (input.business.trim().length > LIMITS.business)
    errors.business = `Please keep the business name under ${LIMITS.business} characters.`

  if (!email) errors.email = 'Please enter your email address.'
  else if (email.length > LIMITS.email || !EMAIL.test(email))
    errors.email = 'Please enter a valid email address, like name@example.co.nz.'

  if (!input.service) errors.service = 'Please choose the service you are interested in.'
  else if (!(serviceOptions as readonly string[]).includes(input.service))
    errors.service = 'Please choose a service from the list.'

  if (input.budget && !(budgetOptions as readonly string[]).includes(input.budget))
    errors.budget = 'Please choose a budget from the list.'

  if (!message) errors.message = 'Please tell us a little about your project.'
  else if (message.length < LIMITS.messageMin)
    errors.message = `Please add a little more detail (at least ${LIMITS.messageMin} characters).`
  else if (message.length > LIMITS.message)
    errors.message = `Please keep your message under ${LIMITS.message} characters.`

  if (!input.privacy) errors.privacy = 'Please confirm you have read the privacy policy.'

  return errors
}

export function isSpam(input: Pick<Enquiry, 'website'>): boolean {
  return input.website.trim().length > 0
}
