import { Link } from 'react-router'
import { pagePaths } from './knowledge'

/**
 * Renders a chat reply: paragraphs, "- " bullet lists, **bold** and
 * [links](/path). Only links to real pages on this site become links
 * (client-side navigation); anything else is shown as plain text.
 * Produces React elements only, never HTML.
 */
function inline(text, onNavigate, keyPrefix) {
  const nodes = []
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  let match
  let n = 0
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `${keyPrefix}-${n++}`
    if (match[1]) {
      nodes.push(
        <strong key={key} className="font-semibold text-fg">
          {match[1]}
        </strong>,
      )
    } else {
      const [label, href] = [match[2], match[3]]
      const path = href.split(/[?#]/)[0]
      if (href.startsWith('/') && pagePaths.has(path)) {
        nodes.push(
          <Link
            key={key}
            to={href}
            onClick={onNavigate}
            className="font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
          >
            {label}
          </Link>,
        )
      } else {
        nodes.push(label)
      }
    }
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export function ChatText({ text, onNavigate }) {
  const blocks = []
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  let i = 0
  while (i < lines.length) {
    const key = `b${i}`
    if (!lines[i].trim()) {
      i++
      continue
    }
    if (/^\s*[-*•]\s+/.test(lines[i])) {
      const items = []
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        items.push(
          <li key={`${key}-${items.length}`}>
            {inline(lines[i].replace(/^\s*[-*•]\s+/, ''), onNavigate, `${key}-${items.length}`)}
          </li>,
        )
        i++
      }
      blocks.push(
        <ul key={key} className="list-disc space-y-1 pl-4 marker:text-fg-3">
          {items}
        </ul>,
      )
      continue
    }
    const para = []
    while (i < lines.length && lines[i].trim() && !/^\s*[-*•]\s+/.test(lines[i])) {
      para.push(lines[i].replace(/^#+\s+/, ''))
      i++
    }
    blocks.push(<p key={key}>{inline(para.join(' '), onNavigate, key)}</p>)
  }
  return <div className="space-y-2">{blocks}</div>
}
