import type { ReactNode } from 'react'

/**
 * Small, safe Markdown renderer for Insights articles.
 * Produces React elements only (no innerHTML), so article content can
 * never inject markup or scripts.
 *
 * Supports: ## / ### headings, paragraphs, - and 1. lists, > quotes,
 * **bold**, *italic*, `code`, [links](https://…) and ``` code blocks.
 */

const SAFE_URL = /^(https?:\/\/|mailto:|\/(?!\/)|#)/i

export function isSafeUrl(url: string): boolean {
  return SAFE_URL.test(url.trim())
}

export function renderInline(text: string, keyPrefix = 'i'): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/g
  let last = 0
  let match: RegExpExecArray | null
  let n = 0

  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `${keyPrefix}-${n++}`
    if (match[2]) nodes.push(<strong key={key}>{match[2]}</strong>)
    else if (match[3]) nodes.push(<em key={key}>{match[3]}</em>)
    else if (match[4]) nodes.push(<code key={key}>{match[4]}</code>)
    else if (match[5] && match[6]) {
      const href = match[6]
      if (isSafeUrl(href)) {
        const external = /^https?:/i.test(href)
        nodes.push(
          <a
            key={key}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {match[5]}
          </a>,
        )
      } else {
        nodes.push(match[5])
      }
    }
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export function renderMarkdown(source: string): ReactNode[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const out: ReactNode[] = []
  let i = 0
  let k = 0

  while (i < lines.length) {
    const line = lines[i]!
    const key = `b-${k++}`

    if (!line.trim()) {
      i++
      continue
    }

    if (line.startsWith('```')) {
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i]!.startsWith('```')) code.push(lines[i++]!)
      i++
      out.push(
        <pre key={key}>
          <code>{code.join('\n')}</code>
        </pre>,
      )
      continue
    }

    const heading = /^(#{2,4})\s+(.*)$/.exec(line)
    if (heading) {
      const level = heading[1]!.length
      const content = renderInline(heading[2]!, key)
      out.push(
        level === 2 ? (
          <h2 key={key}>{content}</h2>
        ) : level === 3 ? (
          <h3 key={key}>{content}</h3>
        ) : (
          <h4 key={key}>{content}</h4>
        ),
      )
      i++
      continue
    }

    if (/^>\s?/.test(line)) {
      const quote: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i]!))
        quote.push(lines[i++]!.replace(/^>\s?/, ''))
      out.push(<blockquote key={key}>{renderInline(quote.join(' '), key)}</blockquote>)
      continue
    }

    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line)
      const itemPattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/
      const items: ReactNode[] = []
      while (i < lines.length && itemPattern.test(lines[i]!)) {
        const itemKey = `${key}-${items.length}`
        items.push(
          <li key={itemKey}>{renderInline(lines[i++]!.replace(itemPattern, ''), itemKey)}</li>,
        )
      }
      out.push(ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>)
      continue
    }

    const para: string[] = []
    while (
      i < lines.length &&
      lines[i]!.trim() &&
      !/^(#{2,4}\s|>|[-*]\s|\d+\.\s|```)/.test(lines[i]!)
    ) {
      para.push(lines[i++]!)
    }
    out.push(<p key={key}>{renderInline(para.join(' '), key)}</p>)
  }

  return out
}
