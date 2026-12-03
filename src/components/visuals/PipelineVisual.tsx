import { m } from 'motion/react'
import { FileText, ScanText, Sparkles, ShieldCheck, Database } from 'lucide-react'
import { useStepper } from '@/hooks/useStepper'
import { ease } from '@/components/motion/variants'
import { VisualFrame } from './VisualFrame'

const stages = [
  { label: 'Incoming document', icon: FileText },
  { label: 'Data extraction', icon: ScanText },
  { label: 'AI processing', icon: Sparkles },
  { label: 'Validation', icon: ShieldCheck },
  { label: 'Business output', icon: Database },
]

/** Business Automation: information moves stage by stage through a pipeline. */
export function PipelineVisual() {
  return (
    <VisualFrame
      label="automation.pipeline"
      caption="Animated diagram: a document moving through extraction, AI processing and validation into a business system"
    >
      {({ active, reduce }) => <Pipeline active={active} reduce={reduce} />}
    </VisualFrame>
  )
}

function Pipeline({ active, reduce }: { active: boolean; reduce: boolean }) {
  const step = useStepper(stages.length + 1, 1100, active)
  const current = reduce ? stages.length - 1 : Math.min(step, stages.length - 1)

  return (
    <div className="relative px-5 py-8 sm:px-8 sm:py-10">
      <ol className="relative grid grid-cols-5 gap-2 sm:gap-4">
        {/* Track */}
        <div className="absolute top-6 right-[10%] left-[10%] h-px bg-line" aria-hidden="true" />
        <m.div
          className="absolute top-6 left-[10%] h-px origin-left bg-accent shadow-[0_0_8px_var(--st-accent)]"
          style={{ width: '80%' }}
          animate={{ scaleX: current / (stages.length - 1) }}
          transition={{ duration: 0.9, ease }}
          aria-hidden="true"
        />
        {/* Travelling packet */}
        <m.div
          className="absolute top-[1.2rem] size-3 -translate-x-1/2 rounded-[3px] bg-accent shadow-[0_0_14px_var(--st-accent)]"
          animate={{
            left: `${10 + (current / (stages.length - 1)) * 80}%`,
            opacity: step === stages.length && !reduce ? 0 : 1,
          }}
          transition={{ duration: 0.9, ease }}
          aria-hidden="true"
        />
        {stages.map((stage, i) => {
          const Icon = stage.icon
          const done = i < current
          const on = i === current
          return (
            <li key={stage.label} className="relative flex flex-col items-center text-center">
              <span
                className={`relative z-10 flex size-12 items-center justify-center rounded-md border transition-[border-color,background-color,box-shadow] duration-500 ${
                  on
                    ? 'border-accent bg-accent-soft shadow-glow'
                    : done
                      ? 'border-accent/40 bg-surface'
                      : 'border-line bg-surface'
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`size-5 transition-colors duration-500 ${on || done ? 'text-accent' : 'text-fg-3'}`}
                />
              </span>
              <span
                className={`mt-3 text-[0.6875rem] leading-tight transition-colors duration-500 sm:text-xs ${on ? 'text-fg' : 'text-fg-3'}`}
              >
                {stage.label}
              </span>
            </li>
          )
        })}
      </ol>

      {/* Output record that fills in as the document is processed */}
      <div className="mt-8 grid gap-2 rounded-md border border-line bg-bg/70 p-4 font-mono text-[0.6875rem] sm:grid-cols-3">
        {[
          { k: 'supplier', v: 'Example Ltd', at: 1 },
          { k: 'amount', v: '$1,240.00', at: 2 },
          { k: 'status', v: 'Validated ✓', at: 3 },
        ].map((field) => {
          const filled = reduce || current >= field.at
          return (
            <div key={field.k} className="flex justify-between gap-2 sm:block">
              <span className="text-fg-3">{field.k}</span>
              <m.span
                className={`block sm:mt-1 ${field.k === 'status' ? 'text-accent' : 'text-fg'}`}
                animate={{ opacity: filled ? 1 : 0.15 }}
                transition={{ duration: 0.4 }}
              >
                {filled ? field.v : '········'}
              </m.span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
