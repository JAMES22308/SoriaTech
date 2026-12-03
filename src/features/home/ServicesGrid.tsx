import { Link } from 'react-router'
import { useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/content/services'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { ServiceSlug } from '@/types/content'

const meta: Record<ServiceSlug, { line: string; status: string; color: string }> = {
  'software-engineering': {
    line: 'Web apps and systems built around you.',
    status: 'deploying',
    color: 'var(--st-accent)',
  },
  'artificial-intelligence': {
    line: 'AI grounded in your own knowledge.',
    status: 'inferring',
    color: 'var(--st-violet)',
  },
  'intelligent-automation': {
    line: 'Workflows that run themselves.',
    status: 'running',
    color: 'var(--st-amber)',
  },
  'technology-consulting': {
    line: 'Clear advice. Practical roadmaps.',
    status: 'planning',
    color: 'var(--st-coral)',
  },
  'digital-transformation': {
    line: 'From paper and spreadsheets to digital.',
    status: 'migrating',
    color: 'var(--st-blue)',
  },
  'system-integration': {
    line: 'Every system, in sync.',
    status: 'syncing',
    color: 'var(--st-live)',
  },
}

/** Tiny live graph inside each card: three nodes and a travelling pulse. */
function MiniFlow({ color, seed }: { color: string; seed: number }) {
  const reduce = useReducedMotion() ?? false
  const y = [14 + (seed % 3) * 6, 34 - (seed % 2) * 10, 20 + (seed % 4) * 4]
  const d = `M8 ${y[0]} C40 ${y[0]} 44 ${y[1]} 76 ${y[1]} S112 ${y[2]} 144 ${y[2]}`
  return (
    <svg viewBox="0 0 152 44" className="h-11 w-full" aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={1.2} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.4} className="st-flow-path" />
      {[
        [8, y[0]],
        [76, y[1]],
        [144, y[2]],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3} fill="#0b1519" stroke={color} strokeWidth={1.4} />
      ))}
      {!reduce && (
        <circle r={2.4} fill="#fff" style={{ filter: `drop-shadow(0 0 4px ${color})` }}>
          <animateMotion dur={`${2.4 + (seed % 3) * 0.5}s`} repeatCount="indefinite" path={d} />
        </circle>
      )}
    </svg>
  )
}

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="relative overflow-hidden py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="relative container-st">
        <SectionHeading id="services-title" eyebrow="Services · 06" title="What we build." />
        <Reveal staggerChildren className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const { line, status, color } = meta[service.slug]
            const Icon = service.icon
            return (
              <RevealItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group relative block h-full overflow-hidden rounded-xl border bg-node backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1"
                  style={{
                    borderColor: `color-mix(in srgb, ${color} 35%, transparent)`,
                    ['--c' as string]: color,
                  }}
                >
                  <span
                    className="flex h-6 items-center justify-between px-3 font-mono text-[9.5px] font-semibold tracking-[0.14em] uppercase"
                    style={{ background: color, color: '#06120f' }}
                  >
                    <span>Service</span>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      boxShadow: `inset 0 0 0 1px ${color}, 0 0 40px color-mix(in srgb, ${color} 30%, transparent)`,
                    }}
                  />
                  <span className="block p-4 sm:p-5">
                    <span className="flex items-start justify-between gap-4">
                      <span
                        className="grid size-10 place-items-center rounded-lg border"
                        style={{
                          color,
                          borderColor: `color-mix(in srgb, ${color} 35%, transparent)`,
                          background: `color-mix(in srgb, ${color} 12%, transparent)`,
                        }}
                      >
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 text-fg-3 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--c)]"
                      />
                    </span>
                    <span className="mt-4 block font-display text-lg font-semibold text-fg sm:mt-5">
                      {service.title}
                    </span>
                    <span className="mt-1.5 block text-sm text-fg-2">{line}</span>
                    <span className="mt-4 block border-t border-node-line pt-3 sm:mt-5">
                      <span className="hidden sm:block">
                        <MiniFlow color={color} seed={i} />
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-fg-3">
                        <span
                          className="st-node-pulse size-1.5 rounded-full"
                          style={{ background: color, boxShadow: `0 0 6px ${color}` }}
                        />
                        {status}
                      </span>
                    </span>
                  </span>
                </Link>
              </RevealItem>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
