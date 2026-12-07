import { Link } from 'react-router'
import { ArrowUpRight, BrainCircuit, Cable, Check, Code2, Workflow } from 'lucide-react'
import { serviceTheme } from '@/content/serviceTheme'

const tint = (color, pct, base = 'transparent') => `color-mix(in srgb, ${color} ${pct}%, ${base})`

/** Shared card shell: icon, title, one-liner, link to the service page. */
function Card({ slug, title, icon: Icon, className = '', children }) {
  const { color, line } = serviceTheme[slug]
  return (
    <Link
      to={`/services/${slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-[rgb(13_22_34/88%)] p-5 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_var(--glow)] ${className}`}
      style={{ '--glow': tint(color, 30), borderColor: tint(color, 28) }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid size-10 place-items-center rounded-xl border"
          style={{ color, borderColor: tint(color, 30), background: tint(color, 12) }}
        >
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-fg-3 transition-colors group-hover:text-fg"
        />
      </div>
      <p className="mt-4 font-display text-[17px] leading-tight font-semibold text-fg">{title}</p>
      <p className="mt-1 text-[13px] leading-snug text-fg-2">{line}</p>
      <div aria-hidden="true" className="mt-4 flex-1">
        {children}
      </div>
    </Link>
  )
}

function CodeSnippet() {
  const rows = [
    [
      ['c', 'const '],
      ['f', 'invoice'],
      ['p', ' = '],
      ['k', 'await '],
      ['f', 'extract'],
      ['p', '(doc)'],
    ],
    [
      ['k', 'if '],
      ['p', '(invoice.'],
      ['f', 'valid'],
      ['p', ') {'],
    ],
    [
      ['p', '  '],
      ['k', 'await '],
      ['f', 'accounts'],
      ['p', '.'],
      ['f', 'sync'],
      ['p', '(invoice)'],
    ],
    [
      ['p', '} '],
      ['k', 'else '],
      ['p', '{'],
    ],
    [
      ['p', '  '],
      ['f', 'review'],
      ['p', '.'],
      ['f', 'request'],
      ['p', '(invoice)'],
    ],
    [['p', '}']],
  ]
  const tone = {
    c: 'var(--st-violet)',
    k: 'var(--st-coral)',
    f: 'var(--st-accent)',
    p: 'var(--st-fg-2)',
  }
  return (
    <div className="h-full rounded-xl border border-[#1d3338] bg-[#06121a] p-3 font-mono text-[10.5px] leading-[1.75]">
      <div className="mb-2 flex gap-1.5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </div>
      {rows.map((row, i) => (
        <div key={i} className="flex whitespace-pre">
          <span className="mr-3 w-3 text-right text-fg-3">{i + 1}</span>
          {row.map(([t, text], j) => (
            <span key={j} style={{ color: tone[t] }}>
              {text}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Chat() {
  return (
    <div className="space-y-2 text-[11px] leading-snug">
      <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-surface-2 px-3 py-1.5 text-fg">
        What&apos;s our refund policy?
      </p>
      <p className="w-fit max-w-[90%] rounded-xl rounded-bl-sm border border-violet/30 bg-violet/10 px-3 py-1.5 text-fg">
        Refunds within 30 days.{' '}
        <span className="font-mono text-[9.5px] text-violet">source: policy.pdf</span>
      </p>
    </div>
  )
}

function Flow() {
  const steps = ['Inbox', 'AI', 'Done']
  return (
    <div className="flex items-center gap-1.5">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5">
          <span
            className={`rounded-md border px-2 py-1 font-mono text-[10px] ${i === steps.length - 1 ? 'border-live/40 bg-live/10 text-live' : 'border-amber/35 bg-amber/10 text-fg'}`}
          >
            {i === steps.length - 1 && <Check className="mr-1 inline size-3" strokeWidth={2.5} />}
            {s}
          </span>
          {i < steps.length - 1 && <span className="h-px w-3 bg-amber/60" />}
        </div>
      ))}
    </div>
  )
}

function Systems() {
  const systems = ['CRM', 'Accounts', 'Website', 'Inventory']
  return (
    <div className="relative flex items-center justify-between gap-2">
      <span className="absolute inset-x-4 top-1/2 h-px bg-gradient-to-r from-live/0 via-live/60 to-live/0" />
      {systems.map((s) => (
        <span
          key={s}
          className="relative rounded-full border border-live/35 bg-[#0b1a1f] px-3 py-1 font-mono text-[10.5px] text-fg"
        >
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-live align-middle" />
          {s}
        </span>
      ))}
    </div>
  )
}

/**
 * Simple hero visual: a bento grid of the core services, each with a small,
 * plain illustration. Every card links to its service page.
 */
export function HeroBento() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 bg-[radial-gradient(ellipse_at_50%_45%,rgb(66_232_213/12%),transparent_65%)]"
      />
      <div className="relative grid gap-3 sm:grid-cols-2">
        <Card
          slug="software-engineering"
          title="Custom Software"
          icon={Code2}
          className="sm:row-span-2"
        >
          <CodeSnippet />
        </Card>
        <Card slug="artificial-intelligence" title="AI Solutions" icon={BrainCircuit}>
          <Chat />
        </Card>
        <Card slug="intelligent-automation" title="Automation" icon={Workflow}>
          <Flow />
        </Card>
        <Card slug="system-integration" title="Integration" icon={Cable} className="sm:col-span-2">
          <Systems />
        </Card>
      </div>
    </div>
  )
}
