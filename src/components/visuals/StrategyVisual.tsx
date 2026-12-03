import { m } from 'motion/react'
import { useStepper } from '@/hooks/useStepper'
import { ease } from '@/components/motion/variants'
import { VisualFrame } from './VisualFrame'

const layers = [
  { label: 'Goals', items: ['Growth', 'Efficiency', 'Risk'] },
  { label: 'Teams', items: ['Sales', 'Ops', 'Finance', 'Service'] },
  { label: 'Systems', items: ['CRM', 'Portal', 'Ledger', 'AI'] },
  { label: 'Data', items: ['Clients', 'Docs', 'Records'] },
]

/** Paths (one item index per layer) traced from a goal down to its data. */
const traces = [
  [1, 1, 1, 1],
  [0, 0, 0, 0],
  [2, 2, 2, 2],
  [1, 3, 3, 1],
]

/** Technology Consulting: tracing business goals through teams to systems and data. */
export function StrategyVisual() {
  return (
    <VisualFrame
      label="strategy.map"
      caption="Animated diagram: business goals traced through teams to the systems and data that support them"
    >
      {({ active }) => <Strategy active={active} />}
    </VisualFrame>
  )
}

function Strategy({ active }: { active: boolean }) {
  const t = useStepper(traces.length, 2600, active)
  const trace = traces[t]!

  return (
    <div className="space-y-3 px-5 py-7 sm:px-8">
      {layers.map((layer, li) => (
        <div
          key={layer.label}
          className="grid grid-cols-[4.5rem_1fr] items-center gap-3 sm:grid-cols-[7rem_1fr]"
        >
          <span className="font-mono text-[0.625rem] tracking-[0.14em] text-fg-3 uppercase">
            {layer.label}
          </span>
          <div className="flex min-w-0 gap-1.5 sm:gap-2">
            {layer.items.map((item, ii) => {
              const lit = trace[li] === ii
              return (
                <m.span
                  key={item}
                  title={item}
                  className="relative min-w-0 flex-1 truncate rounded-sm border px-1 py-2 text-center text-[0.625rem] sm:px-2 sm:text-xs"
                  animate={{
                    borderColor: lit ? 'rgba(66,232,213,0.7)' : 'rgba(36,50,69,1)',
                    backgroundColor: lit ? 'rgba(66,232,213,0.1)' : 'rgba(17,28,45,0.6)',
                    color: lit ? '#F8FAFC' : '#8291A7',
                  }}
                  transition={{ duration: 0.45, ease, delay: lit ? li * 0.18 : 0 }}
                >
                  {item}
                </m.span>
              )
            })}
          </div>
        </div>
      ))}
      <div className="grid grid-cols-[4.5rem_1fr] items-center gap-3 pt-3 sm:grid-cols-[7rem_1fr]">
        <span className="font-mono text-[0.625rem] tracking-[0.14em] text-fg-3 uppercase">
          Roadmap
        </span>
        <div className="relative h-6">
          <div className="absolute top-1/2 h-px w-full bg-line" />
          <m.div
            className="absolute top-1/2 h-px origin-left bg-accent"
            style={{ width: '100%' }}
            animate={{ scaleX: (t + 1) / traces.length }}
            transition={{ duration: 0.9, ease }}
          />
          {['Now', 'Next', 'Later'].map((label, i) => (
            <span
              key={label}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-line bg-bg px-1.5 font-mono text-[0.625rem] text-fg-2"
              style={{ left: `${15 + i * 35}%` }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
