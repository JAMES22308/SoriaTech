import { parseFrontmatter } from '@/lib/frontmatter'

/**
 * Insights articles are Markdown files in ./insights.
 * Files are loaded at build time; drafts (draft: true) and files whose
 * name starts with "_" are excluded from production builds.
 */
const files = import.meta.glob('./insights/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function toArticle(path, raw) {
  const { data, body } = parseFrontmatter(raw)
  const slug = path.split('/').pop().replace(/\.md$/, '').replace(/^_/, '')
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? '',
    date: data.date ?? '',
    author: data.author ?? 'Soria Tech',
    topic: data.topic ?? 'General',
    draft: data.draft === 'true' || path.includes('/_'),
    body,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  }
}

const all = Object.entries(files).map(([path, raw]) => toArticle(path, raw))

export const articles = all
  .filter((a) => import.meta.env.DEV || !a.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug)
}

export const insightTopics = [
  'Artificial intelligence',
  'Software engineering',
  'Business automation',
  'Technology trends',
  'AI privacy and security',
]
