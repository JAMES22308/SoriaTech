import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import { Activity, ArrowRight } from 'lucide-react'
import { usePauseOffscreen } from '@/hooks/usePauseOffscreen'
import { EngineRing } from './EngineRing'
import { engines } from './engines'
import type { GraphView } from './graphData'

type Feed = { text: string; alert?: boolean }

const feeds: Record<GraphView['id'], Feed[]> = {
  automation: [
    { text: 'Client enquiry classified and routed to the right team' },
    { text: 'AI Assistant drafted a reply for review' },
    { text: 'Human Approval requested on 1 low-confidence item', alert: true },
    { text: 'Business Systems record updated' },
    { text: 'Knowledge Base re-indexed 14 documents' },
    { text: 'Business document generated from template' },
  ],
  architecture: [
    { text: 'API Platform deployed a new build' },
    { text: 'Identity & Access refreshed signing keys' },
    { text: 'Monitoring flagged slow query for review', alert: true },
    { text: 'Integration Layer synced 2 connected systems' },
    { text: 'Database backup verified' },
    { text: 'AI Services request completed within budget' },
  ],
}

const resources = ['Compute', 'Memory', 'Requests / min', 'Network'] as const

function HealthRing({ value, total }: { value: number; total: number }) {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <div className="relative size-[88px] shrink-0">
      <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={r} fill="none" stroke="var(--st-line)" strokeWidth="6" />
        <m.circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="var(--st-accent)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - value / total) }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.4 }}
          style={{ filter: 'drop-shadow(0 0 4px rgb(66 232 213 / 60%))' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="font-display text-2xl leading-none font-semibold text-fg">{value}</span>
        <span className="mt-0.5 text-[10px] text-fg-2">/{total} online</span>
      </div>
    </div>
  )
}

/**
 * Right-hand "telemetry" panel. Everything here is SIMULATED from the
 * diagram's own data and is labelled as such. No real metrics.
 */
export function TelemetryPanel({ view }: { view: GraphView }) {
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLElement>(null)
  const paused = usePauseOffscreen(ref)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reduce || paused) return undefined
    const id = window.setInterval(() => setTick((t) => t + 1), 3200)
    return () => window.clearInterval(id)
  }, [reduce, paused])

  const list = feeds[view.id]
  const items = Array.from({ length: 4 }, (_, i) => list[(tick + list.length - i) % list.length]!)
  const alerts = view.edges.filter((e) => e.tone === 'coral').length
  const stats = [
    ['Nodes', view.nodes.length],
    ['Links', view.edges.length],
    ['Engines', engines.length],
    ['Alerts', alerts],
  ] as const

  const heading = 'mb-3 text-[12px] font-medium text-fg'
  return (
    <aside ref={ref} aria-labelledby="telemetry-title" className="flex h-full flex-col text-[12px]">
      <div className="flex items-center justify-between border-b border-node-line px-5 py-4">
        <h2
          id="telemetry-title"
          className="font-mono text-[10.5px] tracking-[0.14em] text-fg-2 uppercase"
        >
          System telemetry
        </h2>
        <Activity aria-hidden="true" className="size-4 text-fg-2" />
      </div>
      <p className="mx-5 mt-3 rounded-md border border-amber/30 bg-amber/10 px-2.5 py-1.5 text-[10.5px] leading-snug text-amber">
        Simulated: illustrative data from this diagram, not live metrics.
      </p>

      <section aria-label="System health" className="border-b border-node-line px-5 py-4">
        <h3 className={heading}>System Health</h3>
        <div className="flex items-center gap-5">
          <HealthRing value={view.nodes.length} total={view.nodes.length} />
          <dl className="grid flex-1 grid-cols-[1fr_auto] gap-y-1.5 text-fg-2">
            {stats.map(([label, value]) => (
              <div key={label} className="contents">
                <dt>{label}</dt>
                <dd
                  className={`text-right font-mono ${label === 'Alerts' && value > 0 ? 'text-coral' : 'text-fg'}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-label="Activity feed" className="border-b border-node-line px-5 py-4">
        <div className="flex items-center justify-between">
          <h3 className={heading}>Activity Feed</h3>
          <span className="mb-3 flex items-center gap-1.5 text-[10.5px] text-live">
            <span className="st-node-pulse size-1.5 rounded-full bg-live" /> Simulated
          </span>
        </div>
        <ol className="relative space-y-3 before:absolute before:top-2 before:bottom-2 before:left-[3.5px] before:w-px before:bg-node-line">
          {items.map((item, i) => (
            <m.li
              key={`${view.id}-${tick - i}`}
              layout={!reduce}
              initial={i === 0 && tick > 0 ? { opacity: 0, x: -6 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="relative flex gap-3 pl-0"
            >
              <span
                className={`relative mt-1 size-2 shrink-0 rounded-full border ${item.alert ? 'border-coral bg-coral' : 'border-accent bg-bg'}`}
              />
              <span className="flex-1 leading-snug text-fg-2">{item.text}</span>
              <span className="font-mono text-[10px] text-fg-3">
                {i === 0 ? 'now' : `${i * 3}s`}
              </span>
            </m.li>
          ))}
        </ol>
      </section>

      <section aria-label="Resource utilisation" className="border-b border-node-line px-5 py-4">
        <h3 className={heading}>Resource Utilisation</h3>
        <ul className="space-y-2.5">
          {resources.map((label, i) => {
            const value = Math.round(38 + 30 * Math.abs(Math.sin(tick * 0.7 + i * 1.3)))
            return (
              <li key={label}>
                <div className="flex justify-between text-fg-2">
                  <span>{label}</span>
                  <span className="font-mono text-[10.5px]">{value}%</span>
                </div>
                <div className="mt-1.5 h-1 rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent transition-[width] duration-1000 ease-out"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-label="Engine status" className="px-5 py-4">
        <h3 className={heading}>Engine Status</h3>
        <ul className="space-y-2.5">
          {engines.map((engine, i) => (
            <li key={engine.title} className="flex items-center gap-2.5 text-fg-2">
              <EngineRing variant={i as 0 | 1 | 2} className="size-5" />
              <span className="flex-1">{engine.title}</span>
              <span className="text-live">Active</span>
            </li>
          ))}
        </ul>
      </section>

      <Link
        to="/solutions"
        className="group mt-auto flex items-center justify-end gap-2 px-5 py-4 text-fg-2 transition-colors hover:text-accent"
      >
        Explore our solutions
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-0.5"
        />
      </Link>
    </aside>
  )
}
