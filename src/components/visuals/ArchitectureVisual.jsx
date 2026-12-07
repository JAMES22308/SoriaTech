import { m } from 'motion/react'
import { Boxes, Database, Fingerprint, ListTodo, Monitor, Plug, Router } from 'lucide-react'
import { ease } from '@/components/motion/variants'
import { VisualFrame } from './VisualFrame'

/* Design space: three columns of node cards, drawn in the home-studio style. */
const W = 560
const H = 330
const NW = 150
const NH = 58
const HEAD = 16
const col = [16, 205, 394]
const row = [20, 136, 252]

const modules = [
  {
    id: 'ui',
    kind: 'Client',
    title: 'Web app',
    status: 'live',
    icon: Monitor,
    color: 'var(--st-accent)',
    x: col[0],
    y: row[0],
    from: [-30, -14],
  },
  {
    id: 'api',
    kind: 'Gateway',
    title: 'API gateway',
    status: 'routing',
    icon: Router,
    color: 'var(--st-blue)',
    x: col[1],
    y: row[0],
    from: [0, -30],
    core: true,
  },
  {
    id: 'auth',
    kind: 'Security',
    title: 'Identity',
    status: 'verified',
    icon: Fingerprint,
    color: 'var(--st-violet)',
    x: col[2],
    y: row[0],
    from: [30, -14],
  },
  {
    id: 'queue',
    kind: 'Worker',
    title: 'Jobs',
    status: 'queued · 3',
    icon: ListTodo,
    color: 'var(--st-amber)',
    x: col[0],
    y: row[1],
    from: [-30, 14],
  },
  {
    id: 'svc',
    kind: 'Core',
    title: 'Services',
    status: 'running',
    icon: Boxes,
    color: 'var(--st-accent)',
    x: col[1],
    y: row[1],
    from: [0, 20],
  },
  {
    id: 'int',
    kind: 'Connect',
    title: 'Integrations',
    status: 'syncing',
    icon: Plug,
    color: 'var(--st-coral)',
    x: col[2],
    y: row[1],
    from: [30, 14],
  },
  {
    id: 'db',
    kind: 'Data',
    title: 'Database',
    status: 'healthy',
    icon: Database,
    color: 'var(--st-live)',
    x: col[1],
    y: row[2],
    from: [0, 30],
  },
]
const byId = Object.fromEntries(modules.map((mod) => [mod.id, mod]))

/** Connector between two cards: side-to-side on a row, bottom-to-top between rows. */
function link(fromId, toId) {
  const a = byId[fromId]
  const b = byId[toId]
  if (a.y === b.y) {
    const ltr = a.x < b.x
    const sx = ltr ? a.x + NW : a.x
    const ex = ltr ? b.x : b.x + NW
    const y = a.y + HEAD + (NH - HEAD) / 2
    return { d: `M${sx} ${y} H${ex}`, sx, sy: y, ex, ey: y, color: b.color }
  }
  const x = a.x + NW / 2
  const sy = a.y + NH
  const ey = b.y
  return { d: `M${x} ${sy} V${ey}`, sx: x, sy, ex: x, ey, color: b.color }
}

const links = [
  link('ui', 'api'),
  link('api', 'auth'),
  link('api', 'svc'),
  link('svc', 'int'),
  link('svc', 'queue'),
  link('svc', 'db'),
]

const tint = (color, pct, base = 'transparent') => `color-mix(in srgb, ${color} ${pct}%, ${base})`

function Node({ mod, index }) {
  const { x, y, color, core } = mod
  const Icon = mod.icon
  const stroke = core ? 'rgb(96 165 250 / 85%)' : tint(color, 45)
  return (
    <g style={core ? { filter: 'drop-shadow(0 0 10px rgb(59 130 246 / 55%))' } : undefined}>
      <rect
        x={x}
        y={y}
        width={NW}
        height={NH}
        rx="8"
        style={{ fill: core ? 'rgb(10 26 52 / 92%)' : tint(color, 7, '#0b1519'), stroke }}
      />
      {/* Coloured header strip (rounded top, square bottom) */}
      <rect x={x} y={y} width={NW} height={HEAD} rx="8" style={{ fill: color }} />
      <rect x={x} y={y + HEAD / 2} width={NW} height={HEAD / 2} style={{ fill: color }} />
      <text
        x={x + 9}
        y={y + 11}
        fontSize="8"
        fontWeight="600"
        letterSpacing="1.1"
        fontFamily="var(--st-font-mono)"
        fill="#06120f"
      >
        {mod.kind.toUpperCase()}
      </text>
      <text
        x={x + NW - 9}
        y={y + 11}
        fontSize="8"
        fontWeight="600"
        textAnchor="end"
        fontFamily="var(--st-font-mono)"
        fill="#06120f"
      >
        {String(index + 1).padStart(2, '0')}
      </text>

      {/* Icon tile */}
      <rect
        x={x + 9}
        y={y + HEAD + 9}
        width="24"
        height="24"
        rx="5"
        style={{ fill: tint(color, 12), stroke: tint(color, 30) }}
      />
      <Icon
        aria-hidden="true"
        x={x + 14}
        y={y + HEAD + 14}
        width="14"
        height="14"
        strokeWidth={1.75}
        style={{ color }}
      />

      <text
        x={x + 42}
        y={y + HEAD + 18}
        fontSize="11.5"
        fontWeight="600"
        fontFamily="var(--st-font-body)"
        fill="var(--st-fg)"
      >
        {mod.title}
      </text>
      <circle
        className="st-node-pulse"
        cx={x + 45}
        cy={y + HEAD + 29}
        r="2.5"
        style={{ fill: color, filter: `drop-shadow(0 0 3px ${color})` }}
      />
      <text
        x={x + 52}
        y={y + HEAD + 32}
        fontSize="8.5"
        fontFamily="var(--st-font-mono)"
        fill="var(--st-fg-2)"
      >
        {mod.status}
      </text>
    </g>
  )
}

/** Custom Software Development: modules assemble into a connected architecture. */
export function ArchitectureVisual() {
  return (
    <VisualFrame
      label="system.architecture"
      caption="Animated diagram: software modules assembling into a connected system architecture"
    >
      {({ active, reduce }) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
          {links.map((l, i) => (
            <g key={l.d}>
              <m.path
                d={l.d}
                fill="none"
                strokeWidth="1.4"
                style={{ stroke: l.color }}
                strokeOpacity="0.75"
                initial={{ pathLength: reduce ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.7 + i * 0.08 }}
              />
              <circle cx={l.sx} cy={l.sy} r="2.5" style={{ fill: l.color }} />
              <circle cx={l.ex} cy={l.ey} r="2.5" style={{ fill: l.color }} />
              {active && (
                <circle r="2.6" fill="#fff" style={{ filter: `drop-shadow(0 0 4px ${l.color})` }}>
                  <animateMotion
                    dur={`${1.4 + (i % 3) * 0.4}s`}
                    repeatCount="indefinite"
                    path={l.d}
                    begin={`${1.2 + i * 0.2}s`}
                  />
                </circle>
              )}
            </g>
          ))}
          {modules.map((mod, i) => (
            <m.g
              key={mod.id}
              initial={reduce ? false : { opacity: 0, x: mod.from[0], y: mod.from[1] }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: i * 0.07 }}
            >
              <Node mod={mod} index={i} />
            </m.g>
          ))}
        </svg>
      )}
    </VisualFrame>
  )
}
