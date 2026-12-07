/**
 * Central business configuration.
 *
 * Every business identifier, contact detail and link lives here so it can
 * be updated without touching components. Values marked `null` are NOT
 * confirmed yet and are deliberately hidden from the site until they are.
 * See docs/LAUNCH-CHECKLIST.md for the list of outstanding information.
 */

const env = import.meta.env

export const site = {
  name: 'Soria Tech',
  legalName: null,
  tagline: 'Intelligent technology. Real business impact.',
  mission:
    'To engineer secure, intelligent and purposeful technology solutions that simplify complex business processes, improve operational efficiency and empower businesses to grow.',
  vision:
    'To become a trusted, internationally recognised technology partner, known for engineering that is intelligent, secure and genuinely useful.',
  description:
    'Soria Tech is an independent New Zealand technology business engineering custom software, artificial intelligence and intelligent automation for growing organisations.',
  url: env.VITE_SITE_URL?.replace(/\/$/, '') || 'https://www.soriatech.co.nz',
  locale: 'en_NZ',
  country: 'New Zealand',
  email: null,
  phone: null,
  nzbn: null,
  social: [],
  founder: {
    name: 'Michael James Soria',
    role: 'Founder',
    bio: [
      'Michael founded Soria Tech to help organisations put software, artificial intelligence and automation to practical use.',
      'He works directly with each client, from first conversation to delivery and support.',
    ],
    photo: null,
  },
  contactEndpoint: env.VITE_CONTACT_ENDPOINT ?? '',
}

export const navigation = [
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Our Work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
]

export const footerLinks = {
  company: [
    { label: 'About', to: '/about' },
    { label: 'Our Work', to: '/work' },
    { label: 'Insights', to: '/insights' },
    { label: 'Contact', to: '/contact' },
  ],
  services: [
    { label: 'Custom Software Development', to: '/services/software-engineering' },
    { label: 'Artificial Intelligence Solutions', to: '/services/artificial-intelligence' },
    { label: 'Intelligent Business Automation', to: '/services/intelligent-automation' },
    { label: 'Technology Consulting', to: '/services/technology-consulting' },
    { label: 'Digital Transformation', to: '/services/digital-transformation' },
    { label: 'System Integration', to: '/services/system-integration' },
  ],
  legal: [{ label: 'Privacy', to: '/privacy' }],
}
