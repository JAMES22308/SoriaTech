import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import {
  GRAPH_H,
  GRAPH_W,
  NODE_SIZE,
  edgePath,
  toneColor,
  type GraphNode,
  type GraphView,
} from './graphData'

export interface Viewport {
  zoom: number
  x: number
  y: number
}

interface GraphCanvasProps {
  view: GraphView
  viewport: Viewport
  /** Design-space px per screen px (1 / fit scale), for drag maths. */
  unit: number
  panMode: boolean
  locked: boolean
  showGrid: boolean
  showLabels: boolean
  showFlow: boolean
  onPan: (dx: number, dy: number) => void
}

const statusTone: Record<GraphNode['status'], string> = {
  Running: 'var(--st-live)',
  Live: 'var(--st-live)',
  Synced: 'var(--st-live)',
  Ready: 'var(--st-live)',
  Watching: 'var(--st-coral)',
}

function NodeCard({ node, viewId, dim }: { node: GraphNode; viewId: string; dim: boolean }) {
  const w = node.primary ? NODE_SIZE.primaryW : NODE_SIZE.w
  const h = node.primary ? NODE_SIZE.primaryH : NODE_SIZE.h
  const color = toneColor[node.tone]
  const Icon = node.icon
  return (
    <div
      className="absolute"
      style={{ left: node.x - w / 2, top: node.y - h / 2, width: w, height: h }}
    >
      <Link
        to={node.href}
        draggable={false}
        aria-label={`${node.title} (${node.status}). Related service`}
        data-node={node.id}
        className={`group/node flex size-full items-center gap-2.5 rounded-xl border px-3 backdrop-blur-sm transition-[border-color,box-shadow,opacity] duration-300 ${
          node.primary
            ? 'st-core-node bg-[rgb(10_26_52/92%)]'
            : 'border-node-line bg-node hover:border-[color-mix(in_srgb,var(--tone)_60%,transparent)]'
        } ${dim ? 'opacity-55' : ''}`}
        style={{ ['--tone' as string]: color }}
      >
        <span
          className="grid size-8 shrink-0 place-items-center rounded-lg border"
          style={{
            color,
            background: `color-mix(in srgb, ${color} 12%, transparent)`,
            borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
          }}
        >
          <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </span>
        <m.span
          key={viewId}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="min-w-0 flex-1"
        >
          <span className="block text-[11.5px] leading-tight font-medium whitespace-nowrap text-fg">
            {node.title}
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 text-[9.5px] whitespace-nowrap text-fg-2">
            <span
              className="st-node-pulse size-1.5 rounded-full"
              style={{
                background: statusTone[node.status],
                boxShadow: `0 0 6px ${statusTone[node.status]}`,
              }}
            />
            {node.status}
            {node.meta && (
              <span className="ml-auto font-mono text-[9px] text-fg-3">{node.meta}</span>
            )}
          </span>
        </m.span>
      </Link>
    </div>
  )
}

const nodeIdOf = (target: EventTarget) =>
  (target as HTMLElement).closest('[data-node]')?.getAttribute('data-node') ?? null

/**
 * The interactive node graph at the heart of the hero. Drawn in a fixed
 * design space; the parent scales it to fit. Background drag pans.
 */
export function GraphCanvas({
  view,
  viewport,
  unit,
  panMode,
  locked,
  showGrid,
  showLabels,
  showFlow,
  onPan,
}: GraphCanvasProps) {
  const reduce = useReducedMotion() ?? false
  const [hover, setHover] = useState<string | null>(null)
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const byId = new Map(view.nodes.map((n) => [n.id, n]))

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (locked || e.button !== 0) return
    const onNode = (e.target as HTMLElement).closest('[data-node]')
    if (onNode && !panMode) return
    drag.current = { x: e.clientX, y: e.clientY, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.moved && Math.hypot(dx, dy) < 4) return
    d.moved = true
    d.x = e.clientX
    d.y = e.clientY
    onPan(dx * unit, dy * unit)
  }
  const endDrag = () => {
    // Keep `moved` briefly so the click that ends a drag doesn't navigate.
    setTimeout(() => (drag.current = null), 0)
  }

  return (
    <div
      className={`absolute inset-0 touch-none select-none ${locked ? '' : panMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={(e) => {
        if (drag.current?.moved) e.preventDefault()
      }}
      onMouseOver={(e) => setHover(nodeIdOf(e.target))}
      onFocus={(e) => setHover(nodeIdOf(e.target))}
      onBlur={() => setHover(null)}
      onMouseLeave={() => setHover(null)}
    >
      <div
        className="absolute top-0 left-0 transition-transform duration-300 ease-out"
        style={{
          width: GRAPH_W,
          height: GRAPH_H,
          transformOrigin: '50% 50%',
          transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
        }}
      >
        <svg
          aria-hidden="true"
          width={GRAPH_W}
          height={GRAPH_H}
          viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
          className="absolute inset-0 overflow-visible"
        >
          <defs>
            <pattern id="st-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.9" fill="rgb(120 170 210 / 22%)" />
            </pattern>
            <filter id="st-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          {showGrid && (
            <rect
              x={-GRAPH_W}
              y={-GRAPH_H}
              width={GRAPH_W * 3}
              height={GRAPH_H * 3}
              fill="url(#st-grid)"
            />
          )}
          {view.edges.map((edge, i) => {
            const a = byId.get(edge.from)
            const b = byId.get(edge.to)
            if (!a || !b) return null
            const { d, start, end } = edgePath(a, b)
            const color = toneColor[edge.tone]
            const lit = hover === edge.from || hover === edge.to
            const faded = hover !== null && !lit
            return (
              <g
                key={`${edge.from}-${edge.to}`}
                style={{ opacity: faded ? 0.3 : 1, transition: 'opacity 300ms' }}
              >
                <path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={lit ? 5 : 4}
                  opacity={0.18}
                  filter="url(#st-glow)"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={lit ? 1.8 : 1.3}
                  opacity={0.85}
                />
                <circle cx={start.x} cy={start.y} r={3.2} fill={color} />
                <circle cx={end.x} cy={end.y} r={3.2} fill={color} />
                {showFlow && !reduce && (
                  <circle r={2.6} fill="#fff" style={{ filter: `drop-shadow(0 0 4px ${color})` }}>
                    <animateMotion
                      dur={`${2.2 + (i % 3) * 0.5}s`}
                      begin={`${i * 0.37}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                )}
              </g>
            )
          })}
        </svg>

        {showLabels &&
          view.edges.map((edge) => {
            const a = byId.get(edge.from)
            const b = byId.get(edge.to)
            if (!a || !b) return null
            const { mid } = edgePath(a, b)
            return (
              <m.span
                key={`${view.id}-${edge.from}-${edge.to}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-md border border-node-line bg-[rgb(10_18_30/90%)] px-2 py-0.5 text-[9.5px] whitespace-nowrap text-fg-2"
                style={{ left: mid.x, top: mid.y }}
              >
                {edge.label}
              </m.span>
            )
          })}

        {view.nodes.map((node) => (
          <NodeCard
            key={node.id}
            node={node}
            viewId={view.id}
            dim={
              hover !== null &&
              hover !== node.id &&
              !view.edges.some(
                (e) =>
                  (e.from === hover && e.to === node.id) || (e.to === hover && e.from === node.id),
              )
            }
          />
        ))}
      </div>
    </div>
  )
}
