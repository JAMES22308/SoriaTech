import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import {
  Check,
  CornerDownLeft,
  GripVertical,
  Loader2,
  Play,
  Plus,
  Rocket,
  Search,
} from 'lucide-react'
import { useScriptedRun } from '@/hooks/useScriptedRun'
import {
  CANVAS_H,
  CANVAS_W,
  kindStyle,
  palette,
  runOrder,
  studioEdges,
  studioNodes,
  studioPath,
  type StudioNode,
} from './studioData'

const STEP_MS = [380, 520, 360, 340, 420, 380]
const RUN_SECONDS = (STEP_MS.reduce((a, b) => a + b, 0) / 1000).toFixed(1)

const results: Record<string, string> = {
  n1: 'Received invoice.pdf (example)',
  n2: 'Invoice · 6 fields · 1 below threshold',
  n3: 'Totals and dates valid',
  n4: 'Supplier matched · no open order',
  n5: 'Sent to approver for review',
  n6: 'Draft bill created (not posted)',
}

type NodeState = 'idle' | 'running' | 'done'

function NodeCard({
  node,
  state,
  selected,
  onSelect,
  inFlow = false,
  subtitle,
}: {
  node: StudioNode
  state: NodeState
  selected: boolean
  onSelect: () => void
  inFlow?: boolean
  subtitle?: string
}) {
  const { label, color } = kindStyle[node.kind]
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Node ${node.num}: ${node.title}, ${label}${state === 'done' ? ', completed' : state === 'running' ? ', running' : ''}`}
      className={`${inFlow ? 'relative w-full' : 'absolute'} overflow-hidden rounded-lg border text-left font-mono transition-[box-shadow,border-color] duration-300`}
      style={{
        ...(inFlow ? {} : { left: node.x, top: node.y, width: node.w, height: node.h }),
        borderColor:
          selected || state !== 'idle' ? color : `color-mix(in srgb, ${color} 45%, transparent)`,
        background: `color-mix(in srgb, ${color} 7%, #0b1519)`,
        boxShadow: selected
          ? `0 0 0 1px ${color}, 0 0 22px color-mix(in srgb, ${color} 45%, transparent)`
          : state === 'running'
            ? `0 0 18px color-mix(in srgb, ${color} 55%, transparent)`
            : 'none',
      }}
    >
      <span
        className="flex h-5 items-center justify-between px-2 text-[8.5px] font-semibold tracking-[0.12em] uppercase"
        style={{ background: color, color: '#06120f' }}
      >
        <span className="truncate">
          {label}
          {node.tag ? ` · ${node.tag}` : ''}
        </span>
        <span className="flex items-center gap-1">
          {state === 'running' && <Loader2 aria-hidden="true" className="size-2.5 animate-spin" />}
          {state === 'done' && <Check aria-hidden="true" className="size-2.5" />}
          {node.num}
        </span>
      </span>
      <span className="block px-2.5 pt-1.5 pb-2">
        <span className="block font-sans text-[12px] font-semibold text-fg">{node.title}</span>
        <span className="mt-0.5 block text-[8.5px] leading-snug text-fg-2">
          {subtitle ?? node.subtitle}
        </span>
      </span>
    </button>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[9px] tracking-[0.16em] text-fg-3 uppercase">{children}</p>
}

/**
 * "Workflow Studio": an interactive, clearly-labelled demonstration of how
 * Soria Tech designs automation (Ref 01 composition). Scripted, not live.
 */
export function WorkflowStudio() {
  const reduce = useReducedMotion() ?? false
  const searchId = useId()
  const { stage, run, reset } = useScriptedRun(STEP_MS, reduce)
  const [selectedId, setSelectedId] = useState('n2')
  const [query, setQuery] = useState('')
  const [zoom, setZoom] = useState(1)
  const [notice, setNotice] = useState('')
  const [settings, setSettings] = useState<Record<string, number[]>>(() =>
    Object.fromEntries(studioNodes.map((n) => [n.id, n.settings.map((s) => s.value)])),
  )
  const [toolsOn, setToolsOn] = useState<Record<string, boolean>>({
    validate_fields: true,
    match_records: true,
  })
  const canvasRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState(1)

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return undefined
    const ro = new ResizeObserver(([entry]) => {
      const w = entry?.contentRect.width ?? 0
      if (w > 0) setFit(Math.min(1.35, (w - 24) / CANVAS_W))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const running = stage > -1 && stage < runOrder.length - 1
  const finished = stage === runOrder.length - 1
  const stateOf = (id: string): NodeState => {
    if (stage === -1) return 'idle'
    const i = runOrder.indexOf(id)
    if (i <= stage) return 'done'
    if (i === Math.floor(stage) + 1) return 'running'
    return 'idle'
  }

  const node = studioNodes.find((n) => n.id === selectedId) ?? studioNodes[1]!
  const kind = kindStyle[node.kind]
  const byId = useMemo(() => new Map(studioNodes.map((n) => [n.id, n])), [])

  const testRun = () => {
    setNotice('')
    if (running) {
      reset()
      return
    }
    run()
  }
  const demoOnly = (what: string) => setNotice(`${what}: demo only. Nothing is deployed or saved.`)
  const matchNode = (item: string) => {
    const hit = studioNodes.find((n) => n.title === item)
    if (hit) setSelectedId(hit.id)
    else setNotice(`"${item}" is illustrative in this demo.`)
  }

  const q = query.trim().toLowerCase()
  const subtitleOf = (n: StudioNode) =>
    n.kind === 'ai'
      ? `temperature ${settings[n.id]?.[0] ?? 0} · tools: ${n.tools.filter((t) => toolsOn[t]).length} enabled`
      : n.subtitle

  return (
    <section
      aria-labelledby="studio-title"
      className="relative overflow-hidden border-b border-node-line bg-[#051116] py-10 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgb(31_181_166/12%),transparent_60%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        {/* Meta bar */}
        <div className="grid items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-fg-3 uppercase md:grid-cols-[1fr_auto_1fr]">
          <p>
            <span className="text-accent">/ Capability demo 01</span>
            <span className="ml-4">Automation · 2026</span>
          </p>
          <h2
            id="studio-title"
            className="text-center font-sans text-lg tracking-normal text-fg normal-case md:text-xl"
          >
            <span className="font-display font-semibold">Workflow Studio.</span>{' '}
            <em className="font-normal text-accent">
              automate the busywork, keep people in control.
            </em>
          </h2>
          <p className="md:text-right">
            Interactive demo <span className="ml-4 text-fg-2">Scripted · not live</span>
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
              demo.soriatech / workspace / <span className="text-fg">document-intake</span> / canvas
            </p>
            <span aria-hidden="true" className="w-12" />
          </div>

          <div className="grid md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[210px_minmax(0,1fr)_280px]">
            {/* Palette */}
            <div className="hidden flex-col gap-3 border-r border-[#1d3338] p-3 lg:flex">
              <div className="flex items-center gap-2.5 rounded-lg border border-[#1d3338] bg-[#0d1d22] p-2.5">
                <span className="grid size-7 place-items-center rounded-md bg-accent font-display text-xs font-bold text-on-accent">
                  D
                </span>
                <span className="flex-1 font-mono text-[10px] leading-tight text-fg-3">
                  <span className="block font-sans text-[12px] font-medium text-fg">
                    Document intake
                  </span>
                  v1 · {finished ? 'ran' : running ? 'running' : 'ready'}
                </span>
                <span className="size-1.5 rounded-full bg-live" />
              </div>
              <label htmlFor={searchId} className="sr-only">
                Search nodes
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-fg-3"
                />
                <input
                  id={searchId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search nodes…"
                  className="w-full rounded-md border border-[#1d3338] bg-[#06121a] py-1.5 pr-2 pl-8 font-mono text-[11px] text-fg placeholder:text-fg-3 focus:border-accent/60 focus:outline-none"
                />
              </div>
              {palette.map((group) => {
                const items = group.items.filter((i) => i.toLowerCase().includes(q))
                if (!items.length) return null
                const { label, color } = kindStyle[group.kind]
                return (
                  <div key={group.kind}>
                    <Label>
                      <span aria-hidden="true">⋮⋮ </span>
                      {label === 'AI' ? 'AI models' : `${label}s`}
                    </Label>
                    <ul className="mt-1.5 space-y-1">
                      {items.map((item) => {
                        const active = node.title === item || node.tag === item
                        return (
                          <li key={item}>
                            <button
                              type="button"
                              onClick={() => matchNode(item)}
                              className={`flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[11.5px] transition-colors ${
                                active
                                  ? 'border-[color:var(--c)] bg-[color-mix(in_srgb,var(--c)_10%,transparent)] text-fg'
                                  : 'border-[#1d3338] bg-[#0b1a1f] text-fg-2 hover:text-fg'
                              }`}
                              style={{ ['--c' as string]: color }}
                            >
                              <span
                                aria-hidden="true"
                                className="size-3 rounded-[3px]"
                                style={{ background: color }}
                              />
                              <span className="flex-1">{item}</span>
                              <GripVertical aria-hidden="true" className="size-3 text-fg-3" />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )
              })}
              <div className="mt-auto flex gap-2 rounded-lg border border-dashed border-[#24404a] p-2.5 text-[11px]">
                <Plus aria-hidden="true" className="mt-0.5 size-3.5 text-accent" />
                <span>
                  <span className="block font-medium text-fg">Built to your process</span>
                  <span className="text-fg-3">We design each node with you.</span>
                </span>
              </div>
            </div>

            {/* Canvas */}
            <div className="flex min-w-0 flex-col border-[#1d3338] md:border-r">
              <div className="flex items-center justify-between gap-3 px-4 pt-3">
                <div className="min-w-0">
                  <Label>Canvas</Label>
                  <p className="truncate font-mono text-[13px] font-semibold text-fg">
                    document-intake-v1
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={testRun}
                    className="inline-flex items-center gap-1.5 rounded-md border border-accent/60 px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] whitespace-nowrap text-accent uppercase transition-colors hover:bg-accent/10"
                  >
                    {running ? (
                      <Loader2 aria-hidden="true" className="size-3 animate-spin" />
                    ) : (
                      <Play aria-hidden="true" className="size-3" />
                    )}
                    {running ? 'Stop' : 'Test run'}
                  </button>
                  <button
                    type="button"
                    onClick={() => demoOnly('Deploy')}
                    className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] whitespace-nowrap text-on-accent uppercase transition-shadow hover:shadow-glow"
                  >
                    <Rocket aria-hidden="true" className="size-3" />
                    Deploy
                  </button>
                </div>
              </div>

              {/* Desktop / tablet: scaled canvas */}
              <div
                ref={canvasRef}
                className="relative hidden flex-1 overflow-hidden sm:block"
                style={{ minHeight: CANVAS_H * fit * zoom + 24 }}
              >
                <div
                  className="absolute top-3 left-1/2 origin-top transition-transform duration-300"
                  style={{
                    width: CANVAS_W,
                    height: CANVAS_H,
                    transform: `translateX(-50%) scale(${fit * zoom})`,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width={CANVAS_W}
                    height={CANVAS_H}
                    className="absolute inset-0 overflow-visible"
                  >
                    {studioEdges.map((edge) => {
                      const a = byId.get(edge.from)!
                      const b = byId.get(edge.to)!
                      const { d, p, q } = studioPath(a, b, edge)
                      const lit = stateOf(edge.from) === 'done' && stateOf(edge.to) !== 'idle'
                      const color = lit ? kindStyle[b.kind].color : 'rgb(110 160 165 / 55%)'
                      return (
                        <g key={`${edge.from}-${edge.to}`}>
                          <path
                            d={d}
                            fill="none"
                            stroke={color}
                            strokeWidth={lit ? 1.6 : 1.1}
                            style={{ transition: 'stroke 300ms' }}
                          />
                          {lit && !reduce && (
                            <circle r={2.4} fill="#fff">
                              <animateMotion dur="0.9s" repeatCount="indefinite" path={d} />
                            </circle>
                          )}
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r={3.4}
                            fill="#0b1519"
                            stroke={kindStyle[a.kind].color}
                            strokeWidth={1.4}
                          />
                          <circle
                            cx={q.x}
                            cy={q.y}
                            r={3.4}
                            fill="#0b1519"
                            stroke={kindStyle[b.kind].color}
                            strokeWidth={1.4}
                          />
                          {edge.label && (
                            <text
                              x={p.x + 8}
                              y={p.y + 3}
                              className="fill-fg-2 font-mono text-[8.5px]"
                            >
                              {edge.label}
                            </text>
                          )}
                        </g>
                      )
                    })}
                  </svg>
                  {studioNodes.map((n) => (
                    <NodeCard
                      key={n.id}
                      node={n}
                      state={stateOf(n.id)}
                      selected={n.id === selectedId}
                      subtitle={subtitleOf(n)}
                      onSelect={() => setSelectedId(n.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Phone: vertical flow */}
              <ol className="space-y-2 px-4 py-4 sm:hidden">
                {runOrder.map((id) => {
                  const n = byId.get(id)!
                  return (
                    <li key={id}>
                      <NodeCard
                        inFlow
                        node={n}
                        state={stateOf(id)}
                        selected={id === selectedId}
                        subtitle={subtitleOf(n)}
                        onSelect={() => setSelectedId(id)}
                      />
                    </li>
                  )
                })}
              </ol>

              <div className="flex items-center justify-between gap-3 px-4 pb-3 font-mono text-[10px]">
                <div className="hidden overflow-hidden rounded-md border border-[#1d3338] sm:flex">
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(1)))}
                    className="px-2.5 py-1 text-fg-2 hover:text-accent"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(1)))}
                    className="border-l border-[#1d3338] px-2.5 py-1 text-fg-2 hover:text-accent"
                  >
                    −
                  </button>
                  <span
                    className="border-l border-[#1d3338] px-2.5 py-1 text-fg-2"
                    aria-live="polite"
                  >
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="border-l border-[#1d3338] px-2.5 py-1 text-fg-2 hover:text-accent"
                  >
                    Fit
                  </button>
                </div>
                <p className="text-accent" aria-live="polite">
                  {finished
                    ? `Last run · ${RUN_SECONDS}s (simulated)`
                    : running
                      ? 'Running…'
                      : 'Not run yet'}
                  <span
                    className={`ml-1.5 inline-block size-1.5 rounded-full ${finished ? 'bg-live' : running ? 'bg-amber' : 'bg-fg-3'}`}
                  />
                </p>
              </div>
            </div>

            {/* Inspector */}
            <div className="flex flex-col gap-4 border-t border-[#1d3338] p-4 md:border-t-0">
              <div>
                <Label>Inspector · node {node.num}</Label>
                <m.div
                  key={node.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center gap-3 rounded-lg border p-3"
                  style={{
                    borderColor: `color-mix(in srgb, ${kind.color} 60%, transparent)`,
                    background: `color-mix(in srgb, ${kind.color} 8%, transparent)`,
                  }}
                >
                  <span
                    className="grid size-8 place-items-center rounded-md"
                    style={{ background: kind.color }}
                  >
                    <span className="size-3 rotate-45 rounded-[2px] bg-[#06120f]" />
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold text-fg">{node.title}</span>
                    <span className="font-mono text-[10px] text-fg-3">{node.model}</span>
                  </span>
                </m.div>
              </div>

              <div>
                <Label>{node.kind === 'ai' ? 'System prompt' : 'Configuration'}</Label>
                <pre className="mt-2 rounded-md border border-[#1d3338] bg-[#06121a] p-3 font-mono text-[10.5px] leading-relaxed whitespace-pre-wrap text-fg-2">
                  {node.prompt.join('\n')}
                </pre>
              </div>

              <div>
                <Label>Settings</Label>
                <div className="mt-2 space-y-2">
                  {node.settings.map((s, i) => {
                    const value = settings[node.id]?.[i] ?? s.value
                    const id = `${node.id}-setting-${i}`
                    return (
                      <div
                        key={s.label}
                        className="rounded-md border border-[#1d3338] bg-[#06121a] px-3 py-2"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <label htmlFor={id} className="text-fg-2">
                            {s.label}
                          </label>
                          <span className="font-mono text-fg">{value}</span>
                        </div>
                        <input
                          id={id}
                          type="range"
                          min={s.min}
                          max={s.max}
                          step={s.step}
                          value={value}
                          onChange={(e) =>
                            setSettings((all) => {
                              const next = [...(all[node.id] ?? [])]
                              next[i] = Number(e.target.value)
                              return { ...all, [node.id]: next }
                            })
                          }
                          className="mt-1.5 w-full accent-[var(--st-accent)]"
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {node.tools.length > 0 && (
                <div>
                  <Label>Tools enabled · {node.tools.filter((t) => toolsOn[t]).length}</Label>
                  <ul className="mt-2 space-y-1.5">
                    {node.tools.map((tool) => (
                      <li key={tool}>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={toolsOn[tool] ?? false}
                          onClick={() => setToolsOn((t) => ({ ...t, [tool]: !t[tool] }))}
                          className="flex w-full items-center gap-2 rounded-md border border-amber/40 bg-amber/5 px-2.5 py-1.5 font-mono text-[10.5px] text-fg-2"
                        >
                          <span className="size-2.5 rounded-[2px] bg-amber" aria-hidden="true" />
                          <span className="flex-1 text-left">{tool}</span>
                          <span className={toolsOn[tool] ? 'text-live' : 'text-fg-3'}>
                            {toolsOn[tool] ? 'ENABLED' : 'OFF'}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <Label>Last run</Label>
                <div
                  className="mt-2 rounded-md border border-[#1d3338] bg-[#06121a] p-3 text-[11px]"
                  aria-live="polite"
                >
                  {stateOf(node.id) === 'done' ? (
                    <p className="flex items-start gap-2 text-fg">
                      <Check aria-hidden="true" className="mt-0.5 size-3.5 text-live" />
                      {results[node.id]}
                    </p>
                  ) : stateOf(node.id) === 'running' ? (
                    <p className="text-amber">Running…</p>
                  ) : (
                    <p className="text-fg-3">No run yet. Press Test run.</p>
                  )}
                </div>
              </div>

              <div className="mt-auto rounded-md border border-[#1d3338] bg-[#06121a] p-3">
                <Label>Run time</Label>
                <p className="mt-1 font-display text-xl font-semibold text-fg">
                  {finished ? `${RUN_SECONDS}s` : '—'}
                  <span className="ml-2 font-mono text-[10px] font-normal text-fg-3">
                    {runOrder.length} steps · simulated
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => demoOnly('Save')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-on-accent uppercase transition-shadow hover:shadow-glow"
              >
                Save node <CornerDownLeft aria-hidden="true" className="size-3.5" />
              </button>
              <p role="status" className="min-h-4 text-[11px] text-amber">
                {notice}
              </p>
            </div>
          </div>
        </div>

        {/* Stack row */}
        <div className="mx-auto mt-8 grid max-w-[1240px] items-center gap-4 border-t border-node-line pt-5 font-mono text-[10px] tracking-[0.14em] text-fg-3 uppercase md:grid-cols-[1fr_auto_1fr]">
          <p>
            <span className="text-accent">/ Stack</span>
            <span className="ml-4 tracking-normal text-fg-2 normal-case">
              React · TypeScript · Node.js · REST APIs · Cloud
            </span>
          </p>
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="flex gap-1">
              {(['trigger', 'ai', 'tool', 'action'] as const).map((k) => (
                <span
                  key={k}
                  className="size-4 rounded-[3px]"
                  style={{ background: kindStyle[k].color }}
                />
              ))}
            </span>
            <span className="tracking-normal normal-case">trigger · ai · tool · action</span>
          </p>
          <p className="tracking-normal normal-case md:text-right">
            <em className="font-sans text-sm text-fg">Soria Tech</em>
            <span className="ml-2">Illustrative example, not a client project</span>
          </p>
        </div>
      </div>
    </section>
  )
}
