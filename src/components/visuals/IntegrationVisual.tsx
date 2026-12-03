import { m } from 'motion/react'
import { Boxes, Calculator, Database, Globe, Mail, Users } from 'lucide-react'
import { useStepper } from '@/hooks/useStepper'
import { VisualFrame } from './VisualFrame'

const systems = [
  { label: 'CRM', icon: Users },
  { label: 'Accounting', icon: Calculator },
  { label: 'Website', icon: Globe },
  { label: 'Inventory', icon: Boxes },
  { label: 'Email', icon: Mail },
  { label: 'Database', icon: Database },
]

const events = [
  'Website order → Inventory reserved',
  'Inventory → Accounting invoice drafted',
  'Accounting → CRM customer updated',
  'CRM → Email confirmation queued',
  'All systems → Database audit log',
  'Website enquiry → CRM contact created',
]

/** System Integration: a hub syncing data between connected systems. */
export function IntegrationVisual() {
  return (
    <VisualFrame
      label="integration.hub"
      caption="Animated diagram: an integration layer passing data between CRM, accounting, website, inventory, email and database systems"
    >
      {({ active, reduce }) => <Hub active={active} reduce={reduce} />}
    </VisualFrame>
  )
}

function Hub({ active, reduce }: { active: boolean; reduce: boolean }) {
  const step = useStepper(systems.length, 1100, active)
  const lit = reduce ? -1 : step

  return (
    <div className="px-5 py-8 sm:px-8 sm:py-10">
      <div className="relative mx-auto aspect-[16/9] max-w-md">
        <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" aria-hidden="true">
          {systems.map((s, i) => {
            const a = (i / systems.length) * Math.PI * 2 - Math.PI / 2
            const x = 160 + Math.cos(a) * 125
            const y = 90 + Math.sin(a) * 68
            const on = i === lit
            return (
              <g key={s.label}>
                <line
                  x1={160}
                  y1={90}
                  x2={x}
                  y2={y}
                  stroke={on ? 'var(--st-accent)' : 'var(--st-line)'}
                  strokeWidth={on ? 1.6 : 1}
                  style={{ transition: 'stroke 400ms' }}
                />
                {on && (
                  <m.circle
                    r={3}
                    fill="var(--st-accent)"
                    initial={{ cx: 160, cy: 90 }}
                    animate={{ cx: x, cy: y }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    style={{ filter: 'drop-shadow(0 0 4px var(--st-accent))' }}
                  />
                )}
              </g>
            )
          })}
        </svg>
        <div className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-md border border-accent bg-surface px-3 py-2 text-center shadow-glow">
          <span className="font-mono text-[0.625rem] tracking-[0.12em] text-accent uppercase">
            Integration
          </span>
          <span className="text-[0.6875rem] text-fg">layer</span>
        </div>
        {systems.map((s, i) => {
          const a = (i / systems.length) * Math.PI * 2 - Math.PI / 2
          const Icon = s.icon
          const on = i === lit
          return (
            <span
              key={s.label}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-md border px-2 py-1 text-[0.6875rem] transition-colors duration-500 ${
                on ? 'border-accent bg-surface text-fg' : 'border-line bg-surface text-fg-2'
              }`}
              style={{ left: `${50 + Math.cos(a) * 39}%`, top: `${50 + Math.sin(a) * 38}%` }}
            >
              <Icon aria-hidden="true" className={`size-3.5 ${on ? 'text-accent' : 'text-fg-3'}`} />
              {s.label}
            </span>
          )
        })}
      </div>
      <p className="mt-6 rounded-md border border-line bg-bg/70 px-3 py-2 font-mono text-[0.6875rem] text-fg-2">
        <span className="text-accent">sync </span>
        {events[reduce ? 0 : step % events.length]}
      </p>
    </div>
  )
}
