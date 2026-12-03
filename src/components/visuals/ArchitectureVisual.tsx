import { m } from 'motion/react'
import { ease } from '@/components/motion/variants'
import { VisualFrame } from './VisualFrame'

const modules = [
  { id: 'ui', label: 'Web app', x: 40, y: 40, w: 128, from: [-40, -20] as const },
  { id: 'api', label: 'API gateway', x: 196, y: 40, w: 128, from: [0, -40] as const },
  { id: 'auth', label: 'Identity', x: 352, y: 40, w: 96, from: [40, -20] as const },
  { id: 'svc', label: 'Services', x: 196, y: 140, w: 128, from: [0, 30] as const },
  { id: 'int', label: 'Integrations', x: 352, y: 140, w: 96, from: [40, 20] as const },
  { id: 'queue', label: 'Jobs', x: 40, y: 140, w: 128, from: [-40, 20] as const },
  { id: 'db', label: 'Database', x: 196, y: 236, w: 128, from: [0, 40] as const },
]

const links = [
  'M168 60 H196',
  'M324 60 H352',
  'M260 80 V140',
  'M324 160 H352',
  'M196 160 H168',
  'M260 180 V236',
]

/** Custom Software Development: modules assemble into a connected architecture. */
export function ArchitectureVisual() {
  return (
    <VisualFrame
      label="system.architecture"
      caption="Animated diagram: software modules assembling into a connected system architecture"
    >
      {({ active, reduce }) => (
        <svg viewBox="0 0 488 296" className="block w-full">
          {links.map((d, i) => (
            <g key={d}>
              <m.path
                d={d}
                stroke="var(--st-accent)"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: reduce ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.9 + i * 0.08 }}
              />
              {active && (
                <circle r="2.5" fill="var(--st-accent)">
                  <animateMotion
                    dur={`${1.6 + (i % 3) * 0.4}s`}
                    repeatCount="indefinite"
                    path={d}
                    begin={`${1.6 + i * 0.25}s`}
                  />
                </circle>
              )}
            </g>
          ))}
          {modules.map((mod, i) => (
            <m.g
              key={mod.id}
              initial={reduce ? false : { opacity: 0, x: mod.from[0] ?? 0, y: mod.from[1] ?? 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: i * 0.08 }}
            >
              <rect
                x={mod.x}
                y={mod.y}
                width={mod.w}
                height="40"
                rx="6"
                fill="var(--st-surface)"
                stroke="var(--st-line)"
              />
              <rect
                x={mod.x}
                y={mod.y}
                width="3"
                height="40"
                rx="1.5"
                fill="var(--st-accent)"
                opacity={mod.id === 'api' ? 1 : 0.45}
              />
              <text
                x={mod.x + 14}
                y={mod.y + 24}
                fontSize="11"
                fill="var(--st-fg)"
                fontFamily="var(--st-font-mono)"
              >
                {mod.label}
              </text>
            </m.g>
          ))}
        </svg>
      )}
    </VisualFrame>
  )
}
