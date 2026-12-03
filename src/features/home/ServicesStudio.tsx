import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import { ArrowRight, Building2, Check } from 'lucide-react'
import { services } from '@/content/services'
import { usePauseOffscreen } from '@/hooks/usePauseOffscreen'
import type { Service, ServiceSlug } from '@/types/content'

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

/* Canvas design space: centre hub with three services either side. */
const W = 600
const H = 450
const NODE = { w: 172, h: 76 }
const HUB = { x: 222, y: 183, w: 156, h: 84 }
const pos = [
  { x: 8, y: 20 },
  { x: 8, y: 187 },
  { x: 8, y: 354 },
  { x: 420, y: 20 },
  { x: 420, y: 187 },
  { x: 420, y: 354 },
]

function edge(i: number) {
  const p = pos[i]!
  const left = i < 3
  const sx = left ? HUB.x : HUB.x + HUB.w
  const sy = HUB.y + HUB.h / 2 + ((i % 3) - 1) * 18
  const ex = left ? p.x + NODE.w : p.x
  const ey = p.y + 20 + (NODE.h - 20) / 2
  const k = left ? -50 : 50
  return { d: `M${sx} ${sy} C${sx + k} ${sy} ${ex - k} ${ey} ${ex} ${ey}`, sx, sy, ex, ey }
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[9px] tracking-[0.16em] text-fg-3 uppercase">{children}</p>
}

function ServiceNode({
  service,
  index,
  selected,
  onSelect,
  inFlow = false,
}: {
  service: Service
  index: number
  selected: boolean
  onSelect: () => void
  inFlow?: boolean
}) {
  const { color, status } = meta[service.slug]
  const p = pos[index]!
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Service ${index + 1}: ${service.title}`}
      className={`${inFlow ? 'relative w-full' : 'absolute'} overflow-hidden rounded-lg border text-left font-mono transition-[box-shadow,border-color] duration-300`}
      style={{
        ...(inFlow ? {} : { left: p.x, top: p.y, width: NODE.w, height: NODE.h }),
        borderColor: selected ? color : `color-mix(in srgb, ${color} 45%, transparent)`,
        background: `color-mix(in srgb, ${color} 7%, #0b1519)`,
        boxShadow: selected
          ? `0 0 0 1px ${color}, 0 0 22px color-mix(in srgb, ${color} 45%, transparent)`
          : 'none',
      }}
    >
      <span
        className="flex h-5 items-center justify-between px-2 text-[8.5px] font-semibold tracking-[0.12em] uppercase"
        style={{ background: color, color: '#06120f' }}
      >
        <span>Service</span>
        <span>{String(index + 1).padStart(2, '0')}</span>
      </span>
      <span className="block px-2.5 pt-1.5 pb-2">
        <span className="block font-sans text-[11.5px] leading-tight font-semibold text-fg">
          {service.title}
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[8.5px] text-fg-2">
          <span
            className="st-node-pulse size-1.5 rounded-full"
            style={{ background: color, boxShadow: `0 0 6px ${color}` }}
          />
          {status}
        </span>
      </span>
    </button>
  )
}

/**
 * Home "What we build": the six services presented as a studio workspace
 * (same visual language as the Workflow Studio). Auto-cycles until clicked.
 */
export function ServicesStudio() {
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLElement>(null)
  const paused = usePauseOffscreen(ref)
  const [index, setIndex] = useState(0)
  const [touched, setTouched] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState(1)

  useEffect(() => {
    if (touched || paused || reduce) return undefined
    const id = window.setInterval(() => setIndex((i) => (i + 1) % services.length), 3800)
    return () => window.clearInterval(id)
  }, [touched, paused, reduce])

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return undefined
    const ro = new ResizeObserver(([entry]) => {
      const w = entry?.contentRect.width ?? 0
      if (w > 0) setFit(Math.min(1.25, (w - 24) / W))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const select = (i: number) => {
    setTouched(true)
    setIndex(i)
  }
  const service = services[index]!
  const { color, line } = meta[service.slug]
  const Icon = service.icon

  return (
    <section
      ref={ref}
      aria-labelledby="services-title"
      data-paused={paused}
      className="relative overflow-hidden border-b border-node-line bg-[#051116] py-10 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgb(59_130_246/10%),transparent_60%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        {/* Meta bar */}
        <div className="grid items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-fg-3 uppercase md:grid-cols-[1fr_auto_1fr]">
          <p>
            <span className="text-accent">/ Services · 06</span>
            <span className="ml-4">What we build</span>
          </p>
          <h2
            id="services-title"
            className="text-center font-sans text-lg tracking-normal text-fg normal-case md:text-xl"
          >
            <span className="font-display font-semibold">What we build.</span>{' '}
            <em className="font-normal text-accent">six services, one team.</em>
          </h2>
          <p className="md:text-right">
            Select a service <span className="ml-4 text-fg-2">Interactive</span>
          </p>
        </div>

        {/* App window */}
        <div className="mx-auto mt-8 max-w-[1240px] overflow-hidden rounded-xl border border-[#1d3338] bg-[#0a171b] shadow-[0_40px_120px_rgb(0_0_0/55%),0_0_0_1px_rgb(66_232_213/4%)]">
          <div className="flex items-center gap-3 border-b border-[#1d3338] px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <p className="mx-auto max-w-full truncate rounded-md border border-[#1d3338] bg-[#06121a] px-4 py-1 font-mono text-[10.5px] text-fg-3">
              soriatech / services / <span className="text-fg">{service.slug}</span>
            </p>
            <span aria-hidden="true" className="w-12" />
          </div>

          <div className="grid md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[210px_minmax(0,1fr)_280px]">
            {/* Left list */}
            <div className="hidden flex-col gap-3 border-r border-[#1d3338] p-3 lg:flex">
              <div className="flex items-center gap-2.5 rounded-lg border border-[#1d3338] bg-[#0d1d22] p-2.5">
                <span className="grid size-7 place-items-center rounded-md bg-accent font-display text-xs font-bold text-on-accent">
                  S
                </span>
                <span className="flex-1 font-mono text-[10px] leading-tight text-fg-3">
                  <span className="block font-sans text-[12px] font-medium text-fg">
                    Soria Tech
                  </span>
                  6 services
                </span>
                <span className="size-1.5 rounded-full bg-live" />
              </div>
              <Label>
                <span aria-hidden="true">⋮⋮ </span>Services
              </Label>
              <ul className="space-y-1">
                {services.map((s, i) => {
                  const c = meta[s.slug].color
                  const on = i === index
                  return (
                    <li key={s.slug}>
                      <button
                        type="button"
                        onClick={() => select(i)}
                        aria-pressed={on}
                        className={`flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[11.5px] transition-colors ${on ? 'text-fg' : 'border-[#1d3338] bg-[#0b1a1f] text-fg-2 hover:text-fg'}`}
                        style={
                          on
                            ? {
                                borderColor: c,
                                background: `color-mix(in srgb, ${c} 10%, transparent)`,
                              }
                            : undefined
                        }
                      >
                        <span
                          aria-hidden="true"
                          className="size-3 shrink-0 rounded-[3px]"
                          style={{ background: c }}
                        />
                        <span className="flex-1 leading-tight">{s.title}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <Link
                to="/services"
                className="mt-auto flex items-center gap-2 rounded-lg border border-dashed border-[#24404a] p-2.5 text-[11px] text-fg-2 hover:text-accent"
              >
                All services <ArrowRight aria-hidden="true" className="ml-auto size-3.5" />
              </Link>
            </div>

            {/* Canvas */}
            <div className="flex min-w-0 flex-col border-[#1d3338] md:border-r">
              <div className="px-4 pt-3">
                <Label>Canvas</Label>
                <p className="truncate font-mono text-[13px] font-semibold text-fg">
                  your-business-v1
                </p>
              </div>

              <div
                ref={canvasRef}
                className="relative hidden flex-1 overflow-hidden sm:block"
                style={{ minHeight: H * fit + 24 }}
              >
                <div
                  className="absolute top-3 left-1/2 origin-top"
                  style={{ width: W, height: H, transform: `translateX(-50%) scale(${fit})` }}
                >
                  <svg
                    aria-hidden="true"
                    width={W}
                    height={H}
                    className="absolute inset-0 overflow-visible"
                  >
                    {services.map((s, i) => {
                      const { d, sx, sy, ex, ey } = edge(i)
                      const c = meta[s.slug].color
                      const on = i === index
                      return (
                        <g
                          key={s.slug}
                          style={{ opacity: on ? 1 : 0.45, transition: 'opacity 300ms' }}
                        >
                          <path d={d} fill="none" stroke={c} strokeWidth={on ? 1.8 : 1.1} />
                          {!reduce && (
                            <circle
                              r={on ? 3 : 2.2}
                              fill="#fff"
                              style={{ filter: `drop-shadow(0 0 4px ${c})` }}
                            >
                              <animateMotion
                                dur={`${on ? 1.2 : 2.6 + (i % 3) * 0.4}s`}
                                repeatCount="indefinite"
                                path={d}
                              />
                            </circle>
                          )}
                          <circle
                            cx={sx}
                            cy={sy}
                            r={3.4}
                            fill="#0b1519"
                            stroke="var(--st-accent)"
                            strokeWidth={1.4}
                          />
                          <circle
                            cx={ex}
                            cy={ey}
                            r={3.4}
                            fill="#0b1519"
                            stroke={c}
                            strokeWidth={1.4}
                          />
                        </g>
                      )
                    })}
                  </svg>
                  {/* Hub */}
                  <div
                    className="st-core-node absolute overflow-hidden rounded-lg border bg-[rgb(10_26_52/92%)] font-mono"
                    style={{ left: HUB.x, top: HUB.y, width: HUB.w, height: HUB.h }}
                  >
                    <span className="flex h-5 items-center justify-between bg-blue px-2 text-[8.5px] font-semibold tracking-[0.12em] text-[#06120f] uppercase">
                      <span>Core</span>
                      <span>00</span>
                    </span>
                    <span className="flex items-center gap-2 px-2.5 py-2">
                      <Building2 aria-hidden="true" className="size-5 text-blue" />
                      <span>
                        <span className="block font-sans text-[12px] font-semibold text-fg">
                          Your business
                        </span>
                        <span className="text-[8.5px] text-fg-2">goals · data</span>
                      </span>
                    </span>
                  </div>
                  {services.map((s, i) => (
                    <ServiceNode
                      key={s.slug}
                      service={s}
                      index={i}
                      selected={i === index}
                      onSelect={() => select(i)}
                    />
                  ))}
                </div>
              </div>

              {/* Phone: list */}
              <ol className="space-y-2 px-4 py-4 sm:hidden">
                {services.map((s, i) => (
                  <li key={s.slug}>
                    <ServiceNode
                      inFlow
                      service={s}
                      index={i}
                      selected={i === index}
                      onSelect={() => select(i)}
                    />
                  </li>
                ))}
              </ol>

              <div className="flex items-center justify-between px-4 pb-3 font-mono text-[10px]">
                <span className="text-fg-3">{touched ? 'manual' : 'auto · cycling'}</span>
                <span className="flex items-center gap-1.5 text-accent">
                  {String(index + 1).padStart(2, '0')} / 06
                  <span className="st-node-pulse size-1.5 rounded-full bg-live" />
                </span>
              </div>
            </div>

            {/* Inspector */}
            <div
              className="flex flex-col gap-4 border-t border-[#1d3338] p-4 md:border-t-0"
              aria-live="polite"
            >
              <div>
                <Label>Inspector · service {String(index + 1).padStart(2, '0')}</Label>
                <m.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center gap-3 rounded-lg border p-3"
                  style={{
                    borderColor: `color-mix(in srgb, ${color} 60%, transparent)`,
                    background: `color-mix(in srgb, ${color} 8%, transparent)`,
                  }}
                >
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-md"
                    style={{ background: color, color: '#06120f' }}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] leading-tight font-semibold text-fg">
                      {service.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-fg-2">{line}</span>
                  </span>
                </m.div>
              </div>

              <div>
                <Label>Capabilities · {Math.min(4, service.offerings.length)}</Label>
                <ul className="mt-2 space-y-1.5">
                  {service.offerings.slice(0, 4).map((o, i) => (
                    <m.li
                      key={`${service.slug}-${o.title}`}
                      initial={reduce ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * i }}
                      className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] text-fg-2"
                      style={{
                        borderColor: `color-mix(in srgb, ${color} 40%, transparent)`,
                        background: `color-mix(in srgb, ${color} 5%, transparent)`,
                      }}
                    >
                      <span
                        className="size-2.5 shrink-0 rounded-[2px]"
                        style={{ background: color }}
                        aria-hidden="true"
                      />
                      <span className="flex-1 truncate">{o.title}</span>
                      <Check aria-hidden="true" className="size-3.5 text-live" />
                    </m.li>
                  ))}
                </ul>
              </div>

              <div>
                <Label>Outcome</Label>
                <p className="mt-2 rounded-md border border-[#1d3338] bg-[#06121a] p-3 text-[12px] text-fg">
                  {service.outcomes[0]}
                </p>
              </div>

              <Link
                to={`/services/${service.slug}`}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-accent py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-on-accent uppercase transition-shadow hover:shadow-glow"
              >
                View service <ArrowRight aria-hidden="true" className="size-3.5" />
                <span className="sr-only">: {service.title}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
