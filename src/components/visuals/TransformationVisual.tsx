import { m } from 'motion/react'
import { useStepper } from '@/hooks/useStepper'
import { ease } from '@/components/motion/variants'
import { VisualFrame } from './VisualFrame'

const phases = ['Discover', 'Prioritise', 'Deliver', 'Embed']

const tasks = [
  { before: 'Paper job sheets', after: 'Mobile job app', at: 1 },
  { before: 'Spreadsheet tracking', after: 'Shared dashboard', at: 2 },
  { before: 'Manual invoicing', after: 'Automated billing', at: 2 },
  { before: 'Email approvals', after: 'Approval workflow', at: 3 },
]

/** Digital Transformation: a phased roadmap turning manual work into digital. */
export function TransformationVisual() {
  return (
    <VisualFrame
      label="transformation.roadmap"
      caption="Animated diagram: a four-phase roadmap progressively replacing manual processes with digital ones"
    >
      {({ active, reduce }) => <Roadmap active={active} reduce={reduce} />}
    </VisualFrame>
  )
}

function Roadmap({ active, reduce }: { active: boolean; reduce: boolean }) {
  const step = useStepper(phases.length + 1, 1300, active)
  const current = reduce ? phases.length : step

  return (
    <div className="px-5 py-8 sm:px-8 sm:py-10">
      <ol className="grid grid-cols-4 gap-2">
        {phases.map((phase, i) => {
          const reached = i < current
          return (
            <li key={phase} className="text-center">
              <div className="h-1.5 overflow-hidden rounded-full bg-line">
                <m.div
                  className="h-full origin-left rounded-full bg-accent shadow-[0_0_8px_var(--st-accent)]"
                  animate={{ scaleX: reached ? 1 : 0 }}
                  transition={{ duration: 0.8, ease }}
                />
              </div>
              <span
                className={`mt-2 block font-mono text-[0.625rem] tracking-[0.12em] uppercase transition-colors duration-500 ${reached ? 'text-accent' : 'text-fg-3'}`}
              >
                {String(i + 1).padStart(2, '0')} {phase}
              </span>
            </li>
          )
        })}
      </ol>

      <ul className="mt-7 grid gap-2 sm:grid-cols-2">
        {tasks.map((task) => {
          const done = current > task.at
          return (
            <li
              key={task.before}
              className={`flex items-center justify-between gap-3 rounded-md border px-3 py-2.5 text-xs transition-colors duration-500 ${
                done ? 'border-accent/40 bg-accent-soft' : 'border-amber/30 bg-amber/5'
              }`}
            >
              <m.span
                key={done ? 'after' : 'before'}
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-fg"
              >
                {done ? task.after : task.before}
              </m.span>
              <span
                className={`font-mono text-[0.625rem] uppercase ${done ? 'text-accent' : 'text-amber'}`}
              >
                {done ? 'digital' : 'manual'}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
