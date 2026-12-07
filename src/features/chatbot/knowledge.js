/**
 * What the chat assistant knows about the website.
 *
 * Built from the same content modules the pages render, so the assistant
 * never drifts from the site. Used in two places:
 * - the browser: `sitePages` decides which links in a reply are real pages
 *   (anything else is shown as plain text) and powers the offline helper;
 * - the server: scripts/build-chat-knowledge.mjs turns `buildKnowledgeText()`
 *   into api/_lib/chat-knowledge.js for the Claude system prompt.
 */
import { footerLinks, site } from '@/config/site'
import { faqs } from '@/content/faq'
import { articles as allArticles } from '@/content/insights'
import { deliveryProcess } from '@/content/process'
import { services } from '@/content/services'
import { solutions } from '@/content/solutions'
import { work } from '@/content/work'

// Drafts are visible in development only; the assistant should never mention them.
const articles = allArticles.filter((a) => !a.draft)

/** Extra words that point to each service page (used by the offline helper). */
const serviceKeywords = {
  'software-engineering': ['software', 'app', 'web app', 'website', 'develop', 'code', 'bespoke'],
  'artificial-intelligence': [
    'ai',
    'artificial intelligence',
    'chatbot',
    'assistant',
    'agent',
    'llm',
    'gpt',
    'claude',
  ],
  'intelligent-automation': [
    'automate',
    'automation',
    'workflow',
    'repetitive',
    'business automation',
  ],
  'technology-consulting': ['consult', 'consulting', 'advice', 'strategy', 'roadmap', 'plan'],
  'digital-transformation': [
    'digital transformation',
    'paper',
    'spreadsheet',
    'modernise',
    'modernize',
    'migrate',
    'cloud',
  ],
  'system-integration': [
    'integrate',
    'integration',
    'api',
    'connect',
    'sync',
    'xero',
    'crm',
    'talk to each other',
    'disconnected',
    'double entry',
  ],
}

/** Every page a visitor can be sent to, with words that suggest it. */
export const sitePages = [
  {
    path: '/',
    title: 'Home',
    keywords: ['home', 'start', 'main page', 'overview'],
  },
  {
    path: '/services',
    title: 'Services',
    keywords: ['service', 'services', 'offer', 'what do you do', 'build', 'help with'],
  },
  ...services.map((s) => ({
    path: `/services/${s.slug}`,
    title: s.title,
    keywords: serviceKeywords[s.slug] ?? [],
  })),
  {
    path: '/solutions',
    title: 'Solutions',
    keywords: ['solution', 'problem', 'admin', 'documents', 'invoice', 'spreadsheet', 'manual'],
  },
  {
    path: '/work',
    title: 'Our Work',
    keywords: ['work', 'portfolio', 'project', 'example', 'case study', 'demo', 'prototype'],
  },
  ...work.map((w) => ({ path: `/work/${w.slug}`, title: w.title, keywords: [] })),
  {
    path: '/insights',
    title: 'Insights',
    keywords: ['insight', 'blog', 'article', 'news', 'read', 'learn'],
  },
  ...articles.map((a) => ({ path: `/insights/${a.slug}`, title: a.title, keywords: [] })),
  {
    path: '/about',
    title: 'About',
    keywords: ['about', 'who', 'founder', 'michael', 'team', 'company', 'mission', 'values'],
  },
  {
    path: '/contact',
    title: 'Contact',
    keywords: [
      'contact',
      'quote',
      'price',
      'pricing',
      'cost',
      'budget',
      'hire',
      'talk',
      'call',
      'meeting',
      'email',
      'enquiry',
      'inquiry',
      'start a project',
    ],
  },
  {
    path: '/privacy',
    title: 'Privacy',
    keywords: ['privacy', 'data', 'personal information', 'cookies'],
  },
]

export const pagePaths = new Set(sitePages.map((p) => p.path))

/** Plain-text summary of the whole site for the assistant's system prompt. */
export function buildKnowledgeText() {
  const lines = []
  const add = (...l) => lines.push(...l)

  add(`# ${site.name}`, site.description, `Tagline: ${site.tagline}`, `Mission: ${site.mission}`)
  add(`Based in: ${site.country}. Founder: ${site.founder.name} (${site.founder.role}).`)
  add(...site.founder.bio)
  add(
    'Contact: visitors get in touch through the enquiry form on the Contact page (/contact). ' +
      'No public email address or phone number is published yet, so never invent one.',
  )

  add('', '## Pages (the only links you may use)')
  for (const p of sitePages) add(`- ${p.title}: ${p.path}`)

  add('', '## Services')
  for (const s of services) {
    add('', `### ${s.title} (${`/services/${s.slug}`})`, s.summary)
    add('Capabilities:', ...s.offerings.map((o) => `- ${o.title}: ${o.description}`))
    if (s.outcomes?.length) add('Outcomes:', ...s.outcomes.map((o) => `- ${o}`))
    if (s.approach?.length) add('Approach:', ...s.approach.map((o) => `- ${o}`))
  }

  add('', '## Common problems we solve (Solutions page, /solutions)')
  for (const s of solutions) {
    add(
      `- ${s.problem}: ${s.description} Approach: ${s.approach} Related services: ${s.services.map((slug) => `/services/${slug}`).join(', ')}`,
    )
  }

  add('', '## Our Work (/work)')
  add(
    'Soria Tech is a new business. These are capability demonstrations and R&D concepts, not client case studies. Never describe them as client work.',
  )
  for (const w of work) add(`- ${w.title} (/work/${w.slug}), ${w.kind}, ${w.status}: ${w.summary}`)

  add('', '## How we deliver')
  for (const p of deliveryProcess) add(`- ${p.step} ${p.title}: ${p.description}`)

  if (articles.length) {
    add('', '## Insights articles (/insights)')
    for (const a of articles) add(`- ${a.title} (/insights/${a.slug}): ${a.description}`)
  }

  add('', '## Frequently asked questions')
  for (const f of faqs) add(`Q: ${f.question}`, `A: ${f.answer}`)

  add('', '## Footer service links', ...footerLinks.services.map((l) => `- ${l.label}: ${l.to}`))
  return lines.join('\n')
}
