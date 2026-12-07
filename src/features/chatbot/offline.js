/**
 * Quick answers: the chat's built-in responder, used when the AI assistant
 * isn't available (no API key yet, or a static host). It recognises common
 * questions and answers them from the site's own content, adding a link to
 * the page with more detail. Unknown questions get the closest pages.
 */
import { site } from '@/config/site'
import { faqs } from '@/content/faq'
import { deliveryProcess, principles } from '@/content/process'
import { services } from '@/content/services'
import { solutions } from '@/content/solutions'
import { work } from '@/content/work'
import { sitePages } from './knowledge'

const STOP_WORDS = new Set(
  'a about an and any are be can could do does for from get have how i if in is it its me my of on or our please so tell that the their them there this to us we what when which who why will with would you your'.split(
    ' ',
  ),
)

function words(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
}

/** True if `q` contains the keyword: phrases as substrings, short words whole. */
function has(q, keyword) {
  if (keyword.includes(' ')) return q.includes(keyword)
  return new RegExp(`\\b${keyword}${keyword.length <= 3 ? '\\b' : ''}`).test(q)
}

const any = (q, keywords) => keywords.some((k) => has(q, k))
const link = (title, path) => `[${title}](${path})`
const servicePath = (s) => `/services/${s.slug}`

// ---------------------------------------------------------------------------
// Pages (the fallback for anything we can't answer directly)

export function findPages(question, limit = 3) {
  const q = ` ${question.toLowerCase()} `
  const qWords = words(question)
  return sitePages
    .map((page) => {
      let score = 0
      for (const k of page.keywords) if (has(q, k)) score += 3
      const titleWords = words(page.title)
      for (const w of qWords) if (titleWords.some((t) => t.startsWith(w))) score += 2
      // Prefer specific pages over hubs when scores tie.
      score += page.path.split('/').length * 0.1
      return { page, score }
    })
    .filter((s) => s.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.page)
}

// ---------------------------------------------------------------------------
// Answers

const servicePages = Object.fromEntries(
  sitePages.filter((p) => p.path.startsWith('/services/')).map((p) => [p.path, p]),
)

/** Best-matching service for the question, if it clearly names one. */
function matchService(q) {
  const scored = services
    .map((s) => {
      let score = 0
      for (const k of servicePages[servicePath(s)]?.keywords ?? []) if (has(q, k)) score += 3
      for (const w of words(s.title)) if (has(q, w)) score += 2
      return { s, score }
    })
    .sort((a, b) => b.score - a.score)
  return scored[0].score >= 3 ? scored[0].s : null
}

function explainService(s) {
  const offerings = s.offerings
    .slice(0, 4)
    .map((o) => `- **${o.title}**: ${o.description}`)
    .join('\n')
  const outcomes = s.outcomes?.length
    ? `\n\nWhat it gives you: ${s.outcomes.map((o) => o.charAt(0).toLowerCase() + o.slice(1)).join('; ')}.`
    : ''
  return (
    `**${s.title}**: ${s.summary}\n\nWhat it covers:\n${offerings}${outcomes}\n\n` +
    `More on the ${link(s.title, servicePath(s))} page, or ${link('tell us what you need', '/contact')}.`
  )
}

function listServices() {
  return (
    'We offer six connected services:\n' +
    services.map((s) => `- ${link(s.title, servicePath(s))}: ${s.short}`).join('\n') +
    '\n\nAsk me about any of them and I can explain it in more detail.'
  )
}

/** Words that point to each FAQ, keyed by the start of its question. */
const FAQ_TRIGGERS = [
  [
    'What kinds of businesses',
    [
      'kinds of business',
      'type of business',
      'who do you work with',
      'small business',
      'industries',
      'industry',
    ],
  ],
  [
    'Do I need to know exactly',
    [
      'not sure what',
      "don't know what",
      'dont know what',
      'exactly what',
      'no idea',
      'where to start',
      'where do i start',
    ],
  ],
  [
    'How do you handle privacy',
    ['privacy', 'private', 'secure', 'security', 'sensitive', 'confidential', 'data safe'],
  ],
  ['Will AI replace my staff', ['replace', 'jobs', 'staff', 'employees']],
  [
    'How is a project priced',
    [
      'price',
      'pricing',
      'priced',
      'cost',
      'how much',
      'budget',
      'quote',
      'rates',
      'fee',
      'fees',
      'expensive',
      'afford',
    ],
  ],
  [
    'Do you provide support after launch',
    ['support', 'maintenance', 'maintain', 'after launch', 'look after', 'ongoing', 'updates'],
  ],
  [
    'Do you only work with New Zealand',
    [
      'overseas',
      'international',
      'australia',
      'outside new zealand',
      'other countries',
      'only new zealand',
      'only nz',
      'abroad',
    ],
  ],
]

const FAQ_MORE = {
  'How is a project priced': `To get a figure for your project, ${link('send us a few details', '/contact')}.`,
  'How do you handle privacy': `More in our ${link('Privacy', '/privacy')} statement.`,
}

function answerFaq(q) {
  for (const [start, triggers] of FAQ_TRIGGERS) {
    if (!any(q, triggers)) continue
    const faq = faqs.find((f) => f.question.startsWith(start))
    if (!faq) continue
    const more =
      FAQ_MORE[start] ?? `Want to talk it through? Use the ${link('Contact', '/contact')} page.`
    return `${faq.answer}\n\n${more}`
  }
  return null
}

function explainProcess() {
  return (
    'Every project follows the same five steps:\n' +
    deliveryProcess.map((p) => `- **${p.title}**: ${p.description}`).join('\n') +
    `\n\nTimelines depend on scope: we agree scope, priorities and costs with you in the Design step, and you see working progress early. ${link('Start a conversation', '/contact')} to get a plan for your project.`
  )
}

function explainAbout() {
  return (
    `${site.description}\n\n${site.founder.bio.join(' ')}\n\n` +
    `How we work: ${principles.map((p) => p.title.toLowerCase()).join(', ')}.\n\n` +
    `More on the ${link('About', '/about')} page.`
  )
}

function listWork() {
  return (
    "We're a new business, so these are demonstrations and R&D concepts rather than client projects:\n" +
    work.map((w) => `- ${link(w.title, `/work/${w.slug}`)} (${w.kind}): ${w.summary}`).join('\n') +
    `\n\nSee them all on ${link('Our Work', '/work')}.`
  )
}

function explainContact() {
  return `The best way to reach the team is the enquiry form on the ${link('Contact', '/contact')} page. Tell us a little about your business and what you'd like to improve, and we'll reply personally. You don't need a detailed brief to get started.`
}

// Rough stem so "retyping" matches "retyped" and "invoices" matches "invoice".
const stem = (w) => w.slice(0, 5)

/** A described business problem that matches one on the Solutions page. */
function matchSolution(q) {
  const qWords = words(q)
  const scored = solutions
    .map((s) => {
      const sWords = words(`${s.problem} ${s.description}`)
      let score = 0
      for (const w of qWords) {
        if (w.length > 3 && sWords.some((x) => stem(x) === stem(w))) score++
      }
      return { s, score }
    })
    .sort((a, b) => b.score - a.score)
  return scored[0].score >= 2 ? scored[0].s : null
}

function answerSolution(sol) {
  const related = sol.services
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean)
    .map((s) => link(s.title, servicePath(s)))
    .join(' and ')
  return `That's a common one: ${sol.problem.toLowerCase()}. ${sol.description}\n\nHow we'd approach it: ${sol.approach}\n\nServices that help: ${related}. More on the ${link('Solutions', '/solutions')} page.`
}

function pageFinder(question) {
  const pages = findPages(question)
  const list = (ps) => ps.map((p) => `- ${link(p.title, p.path)}`).join('\n')
  const ask = `Or ask the team directly on the ${link('Contact', '/contact')} page.`
  if (!pages.length) {
    return [
      "I'm not sure I have a good answer for that one. These are the best places to start:",
      list(sitePages.filter((p) => ['/services', '/solutions'].includes(p.path))),
      ask,
    ].join('\n')
  }
  const contact = pages.some((p) => p.path === '/contact') ? '' : `\n\n${ask}`
  return `I don't have a short answer for that, but these pages should help:\n${list(pages)}${contact}`
}

export function offlineReply(question) {
  const q = ` ${question.toLowerCase().replace(/[’‘]/g, "'")} `
  const count = words(question).length

  if (/^\s*(hi|hello|hey|kia ora|g'day|good (morning|afternoon|evening))\b/.test(q) && count <= 3) {
    return 'Kia ora! I can explain any of our services, how a project works, pricing, or point you to the right page. What would you like to know?'
  }
  if (any(q, ['thanks', 'thank you', 'cheers', 'awesome', 'great']) && count <= 4) {
    return `You're welcome! Anything else I can help with? When you're ready, the ${link('Contact', '/contact')} page goes straight to the team.`
  }

  // FAQ topics such as pricing come before services ("how much is automation?").
  const faq = answerFaq(q)
  if (faq) return faq

  if (
    any(q, [
      'what services',
      'which services',
      'services do you',
      'what do you do',
      'what do you offer',
      'what can you do',
      'what can you build',
      'your services',
    ])
  ) {
    return listServices()
  }

  const service = matchService(q)
  if (service) return explainService(service)

  if (
    any(q, [
      'process',
      'how do you work',
      'how does it work',
      'steps',
      'timeline',
      'how long',
      'get started',
      'start a project',
    ])
  ) {
    return explainProcess()
  }
  if (
    any(q, [
      'who are you',
      'who is',
      'about you',
      'about soria',
      'founder',
      'michael',
      'company',
      'based',
      'located',
      'where are you',
      'mission',
      'values',
    ])
  ) {
    return explainAbout()
  }
  if (
    any(q, [
      'portfolio',
      'examples',
      'example',
      'case stud',
      'previous work',
      'past work',
      'your work',
      'projects',
      'demo',
      'clients',
    ])
  ) {
    return listWork()
  }
  if (
    any(q, [
      'contact',
      'email',
      'phone',
      'call',
      'talk to',
      'speak to',
      'meeting',
      'book',
      'reach',
      'get in touch',
      'hire',
    ])
  ) {
    return explainContact()
  }

  const solution = matchSolution(q)
  if (solution) return answerSolution(solution)

  return pageFinder(question)
}
