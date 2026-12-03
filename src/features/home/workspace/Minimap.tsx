import { Crosshair, Maximize, Minus, Plus } from 'lucide-react'
import { GRAPH_H, GRAPH_W, toneColor, type GraphView } from './graphData'
import type { Viewport } from './GraphCanvas'

// The minimap shows a wider "infinite" workspace around the graph.
const WORLD = 2.6
const MAP_W = 154
const MAP_H = Math.round((MAP_W * GRAPH_H) / GRAPH_W)
const k = MAP_W / (GRAPH_W * WORLD)
const ox = (MAP_W - GRAPH_W * k) / 2
const oy = (MAP_H - GRAPH_H * k) / 2

// Ambient "far" points so the minimap reads as a larger workspace.
const ambient = Array.from({ length: 46 }, (_, i) => ({
  x: ((i * 97) % 100) / 100,
  y: ((i * 61 + 17) % 100) / 100,
  coral: i % 9 === 0,
}))

interface MinimapProps {
  view: GraphView
  viewport: Viewport
  onZoom: (delta: number) => void
  onCentre: () => void
  onFit: () => void
}

export function Minimap({ view, viewport, onZoom, onCentre, onFit }: MinimapProps) {
  const vw = GRAPH_W / viewport.zoom
  const vh = GRAPH_H / viewport.zoom
  const cx = GRAPH_W / 2 - viewport.x / viewport.zoom
  const cy = GRAPH_H / 2 - viewport.y / viewport.zoom
  const btn =
    'grid h-8 flex-1 place-items-center text-fg-2 transition-colors hover:bg-surface-2 hover:text-accent'
  return (
    <div className="rounded-xl border border-node-line bg-[rgb(10_18_30/82%)] backdrop-blur-sm">
      <svg
        aria-hidden="true"
        width={MAP_W}
        height={MAP_H}
        className="block"
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      >
        {ambient.map((p, i) => (
          <circle
            key={i}
            cx={6 + p.x * (MAP_W - 12)}
            cy={6 + p.y * (MAP_H - 12)}
            r={0.9}
            fill={p.coral ? 'var(--st-coral)' : 'rgb(66 232 213 / 55%)'}
          />
        ))}
        {view.nodes.map((n) => (
          <circle
            key={n.id}
            cx={ox + n.x * k}
            cy={oy + n.y * k}
            r={n.primary ? 1.8 : 1.2}
            fill={toneColor[n.tone]}
          />
        ))}
        <rect
          x={ox + (cx - vw / 2) * k}
          y={oy + (cy - vh / 2) * k}
          width={vw * k}
          height={vh * k}
          fill="rgb(66 232 213 / 6%)"
          stroke="var(--st-accent)"
          strokeWidth={0.8}
          rx={1.5}
          style={{ transition: 'all 300ms ease-out' }}
        />
      </svg>
      <div className="flex divide-x divide-node-line border-t border-node-line">
        <button type="button" className={btn} onClick={onCentre} aria-label="Centre view">
          <Crosshair aria-hidden="true" className="size-3.5" />
        </button>
        <button type="button" className={btn} onClick={() => onZoom(-0.1)} aria-label="Zoom out">
          <Minus aria-hidden="true" className="size-3.5" />
        </button>
        <button type="button" className={btn} onClick={() => onZoom(0.1)} aria-label="Zoom in">
          <Plus aria-hidden="true" className="size-3.5" />
        </button>
        <button type="button" className={btn} onClick={onFit} aria-label="Fit to view">
          <Maximize aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
