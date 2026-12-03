import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ChevronDown, LayoutGrid } from 'lucide-react'
import { NetworkField } from '@/components/canvas/NetworkField'
import { ParticleWave } from '@/components/canvas/ParticleWave'
import { ButtonLink } from '@/components/ui/Button'
import { ease } from '@/components/motion/variants'
import { useFinePointer } from '@/hooks/useFinePointer'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { usePauseOffscreen } from '@/hooks/usePauseOffscreen'
import { EngineRing } from './EngineRing'
import { engines } from './engines'
import { GraphCanvas, type Viewport } from './GraphCanvas'
import { GRAPH_H, GRAPH_W, toneColor, views } from './graphData'
import { Minimap } from './Minimap'
import { TelemetryPanel } from './TelemetryPanel'
import { ToolRail, type RailState } from './ToolRail'

const clampZoom = (z: number) => Math.min(1.6, Math.max(0.6, Math.round(z * 10) / 10))
const reset: Viewport = { zoom: 1, x: 0, y: 0 }

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
})

/**
 * Home hero: an interactive "AI workspace" canvas (Ref 02 composition).
 * Desktop: tool rail, scaled node graph, minimap and simulated telemetry.
 * Mobile: title, view toggle and a vertical node list.
 */
export function HeroWorkspace() {
  const reduce = useReducedMotion() ?? false
  const fine = useFinePointer()
  const desktop = useMediaQuery('(min-width: 1024px)')
  const wide = useMediaQuery('(min-width: 1280px)')
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const paused = usePauseOffscreen(sectionRef)

  const [viewIndex, setViewIndex] = useState(0)
  const view = views[viewIndex]!
  const [viewport, setViewport] = useState<Viewport>(reset)
  const [rail, setRail] = useState<RailState>({
    tool: 'select',
    grid: false,
    labels: true,
    flow: true,
    locked: false,
  })
  const [scale, setScale] = useState(1)

  // Fit the 860 × 520 design space to the main column's width.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const ro = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? 0
      if (width > 0) setScale(width / GRAPH_W)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [desktop])

  // Gentle mouse-depth parallax (fine pointers only).
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 60, damping: 20 })
  const sy = useSpring(py, { stiffness: 60, damping: 20 })
  const fieldX = useTransform(sx, (v) => v * -14)
  const fieldY = useTransform(sy, (v) => v * -10)
  const graphX = useTransform(sx, (v) => v * 6)
  const graphY = useTransform(sy, (v) => v * 4)
  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!fine || reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }

  const zoomBy = (delta: number) => setViewport((v) => ({ ...v, zoom: clampZoom(v.zoom + delta) }))
  const toggleView = () => setViewIndex((i) => (i + 1) % views.length)
  const continueExploring = () =>
    sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      data-paused={paused}
      onPointerMove={onPointerMove}
      className="relative overflow-hidden border-b border-node-line"
    >
      <m.div aria-hidden="true" className="absolute -inset-6" style={{ x: fieldX, y: fieldY }}>
        <NetworkField density={desktop ? 1 : 0.45} />
      </m.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_45%_45%,rgb(59_130_246/9%),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-90 lg:h-56"
      >
        <ParticleWave />
      </div>

      <div className="relative grid lg:grid-cols-[64px_minmax(0,1fr)] xl:grid-cols-[64px_minmax(0,1fr)_300px]">
        <div className="hidden justify-center border-r border-node-line lg:flex">
          {desktop && (
            <div style={{ height: GRAPH_H * scale + 150 }}>
              <ToolRail
                state={rail}
                zoom={viewport.zoom}
                onChange={(patch) => setRail((s) => ({ ...s, ...patch }))}
                onToggleView={toggleView}
                onZoom={zoomBy}
                onFit={() => setViewport(reset)}
              />
            </div>
          )}
        </div>

        <div className="relative min-w-0" style={{ ['--s' as string]: scale }}>
          {/* Title block: in flow on mobile, overlaid on the scaled stage on desktop */}
          <div className="relative z-10 container-st pt-12 lg:pointer-events-none lg:absolute lg:top-[calc(var(--s)*34px)] lg:left-[calc(var(--s)*30px)] lg:w-[calc(var(--s)*320px)] lg:max-w-none lg:p-0">
            <h1
              id="hero-title"
              className="font-display text-[clamp(2.75rem,10vw,4rem)] leading-none font-semibold tracking-[-0.03em] text-fg lg:text-[calc(var(--s)*54px)]"
            >
              Soria Tech
            </h1>
            <m.p
              {...rise(0.1)}
              className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-fg-2 lg:mt-[calc(var(--s)*14px)] lg:max-w-none lg:text-[calc(var(--s)*13.5px)] lg:leading-[1.45] lg:text-fg"
            >
              Software, AI and automation that move your business forward.
            </m.p>
            <m.div
              {...rise(0.2)}
              role="group"
              aria-label="Workspace view"
              className="pointer-events-auto mt-6 inline-flex rounded-xl border border-node-line bg-[rgb(10_18_30/80%)] p-1 backdrop-blur-sm lg:mt-[calc(var(--s)*16px)] lg:origin-top-left lg:scale-[calc(var(--s)*0.82)]"
            >
              {views.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={i === viewIndex}
                  onClick={() => setViewIndex(i)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[12.5px] whitespace-nowrap transition-colors ${
                    i === viewIndex
                      ? 'bg-[rgb(66_232_213/12%)] text-accent shadow-[inset_0_0_0_1px_rgb(66_232_213/30%)]'
                      : 'text-fg-2 hover:text-fg'
                  }`}
                >
                  {i === 0 ? (
                    <span className="size-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
                  ) : (
                    <LayoutGrid aria-hidden="true" className="size-3.5" />
                  )}
                  {v.label}
                </button>
              ))}
            </m.div>
            <m.div {...rise(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row lg:hidden">
              <ButtonLink to="/services" arrow>
                Explore Our Solutions
              </ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Let&apos;s Talk
              </ButtonLink>
            </m.div>
          </div>

          {/* Desktop stage (mounted on large screens only) */}
          {desktop && (
            <div
              ref={stageRef}
              className="relative hidden lg:block"
              style={{ height: GRAPH_H * scale }}
            >
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.25 }}
                className="absolute top-0 left-0 origin-top-left"
                style={{ width: GRAPH_W, height: GRAPH_H, scale }}
              >
                <m.div className="absolute inset-0" style={{ x: graphX, y: graphY }}>
                  <GraphCanvas
                    view={view}
                    viewport={viewport}
                    unit={1 / scale}
                    panMode={rail.tool === 'pan'}
                    locked={rail.locked}
                    showGrid={rail.grid}
                    showLabels={rail.labels}
                    showFlow={rail.flow}
                    onPan={(dx, dy) => setViewport((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))}
                  />
                </m.div>
                <div className="absolute top-7 right-5">
                  <Minimap
                    view={view}
                    viewport={viewport}
                    onZoom={zoomBy}
                    onCentre={() => setViewport((v) => ({ ...v, x: 0, y: 0 }))}
                    onFit={() => setViewport(reset)}
                  />
                </div>
              </m.div>
              <p className="sr-only">
                Diagram of a {view.label.toLowerCase()}:{' '}
                {view.edges
                  .map(
                    (e) =>
                      `${view.nodes.find((n) => n.id === e.from)?.title} ${e.label} ${view.nodes.find((n) => n.id === e.to)?.title}`,
                  )
                  .join('; ')}
                .
              </p>
            </div>
          )}

          {/* Mobile: simplified vertical flow */}
          <ol
            className="relative container-st mt-10 space-y-3 lg:hidden"
            aria-label={`${view.label} components`}
          >
            <span
              aria-hidden="true"
              className="absolute top-4 bottom-4 left-[calc(var(--st-gutter,1.25rem)+1.6rem)] w-px bg-gradient-to-b from-accent/60 via-blue/50 to-coral/50"
            />
            {[...view.nodes]
              .sort((a, b) => Number(b.primary ?? false) - Number(a.primary ?? false))
              .map((node) => {
                const Icon = node.icon
                const color = toneColor[node.tone]
                return (
                  <li
                    key={`${view.id}-${node.id}`}
                    className={`relative flex items-center gap-3 rounded-xl border px-3 py-2.5 backdrop-blur-sm ${node.primary ? 'st-core-node bg-[rgb(10_26_52/92%)]' : 'border-node-line bg-node'}`}
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-lg border"
                      style={{
                        color,
                        borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
                        background: `color-mix(in srgb, ${color} 12%, transparent)`,
                      }}
                    >
                      <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
                    </span>
                    <span className="flex-1 text-sm font-medium text-fg">{node.title}</span>
                    <span
                      className={`text-xs ${node.status === 'Watching' ? 'text-coral' : 'text-live'}`}
                    >
                      {node.status}
                    </span>
                  </li>
                )
              })}
          </ol>

          {/* Engines */}
          <div className="relative container-st mt-12 lg:mx-[calc(var(--s)*30px)] lg:mt-2 lg:w-auto lg:max-w-none lg:px-0">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-fg-2 uppercase">Engines</p>
            <ul className="mt-4 grid gap-6 border-t border-node-line pt-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-node-line">
              {engines.map((engine, i) => (
                <li key={engine.title} className="flex gap-4 md:px-6 md:first:pl-0">
                  <EngineRing variant={i as 0 | 1 | 2} className="size-10 shrink-0" />
                  <div>
                    <h2 className="text-[15px] font-medium text-fg">{engine.title}</h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-live">
                      <span className="size-1.5 rounded-full bg-live" /> Active
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-fg-2">{engine.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col items-center pt-12 pb-16 text-center lg:pt-10 lg:pb-14">
            <button
              type="button"
              onClick={continueExploring}
              aria-label="Continue exploring"
              className="grid size-11 place-items-center rounded-full border border-node-line bg-[rgb(10_18_30/80%)] text-fg transition-colors hover:border-accent/60 hover:text-accent"
            >
              <ChevronDown aria-hidden="true" className="st-drift size-5" />
            </button>
            <p className="mt-3 text-sm font-medium text-fg">Continue exploring</p>
            <p className="mt-1 text-xs text-fg-2">Services · Studio · Process</p>
          </div>
        </div>

        <div className="hidden border-l border-node-line bg-[rgb(9_16_28/72%)] backdrop-blur-sm xl:block">
          {wide && <TelemetryPanel view={view} />}
        </div>
      </div>
    </section>
  )
}
