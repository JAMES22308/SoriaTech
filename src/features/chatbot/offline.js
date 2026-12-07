/**
 * Offline page finder: used when the AI assistant isn't available, so the
 * chat can still send visitors to the right page. Matches the question
 * against each page's title and keywords.
 */
import { sitePages } from './knowledge'

const STOP_WORDS = new Set(
  'a an and are can do does for from have how i in is it me my of on or our please the to we what with you your'.split(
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

export function findPages(question, limit = 3) {
  const q = ` ${question.toLowerCase()} `
  const qWords = words(question)
  const scored = sitePages
    .map((page) => {
      let score = 0
      for (const k of page.keywords) {
        // Multi-word keywords match as phrases; single words on word boundaries.
        if (
          k.includes(' ')
            ? q.includes(k)
            : new RegExp(`\\b${k}${k.length <= 3 ? '\\b' : ''}`).test(q)
        )
          score += 3
      }
      const titleWords = words(page.title)
      for (const w of qWords) if (titleWords.some((t) => t.startsWith(w))) score += 2
      // Prefer specific pages over hubs when scores tie.
      score += page.path.split('/').length * 0.1
      return { page, score }
    })
    .filter((s) => s.score >= 2)
    .sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((s) => s.page)
}

export function offlineReply(question) {
  const pages = findPages(question)
  const list = (ps) => ps.map((p) => `- [${p.title}](${p.path})`).join('\n')
  if (!pages.length) {
    return [
      "I can't answer that one directly right now, but these are good places to start:",
      list(sitePages.filter((p) => ['/services', '/solutions', '/contact'].includes(p.path))),
      'For anything specific to your business, the [Contact](/contact) page reaches the team directly.',
    ].join('\n')
  }
  const withContact = pages.some((p) => p.path === '/contact')
    ? ''
    : '\n\nWant to talk it through? Use the [Contact](/contact) page.'
  return `These pages should help:\n${list(pages)}${withContact}`
}
