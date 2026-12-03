import { useId, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Badge } from '@/components/ui/Badge'
import { ease } from '@/components/motion/variants'
import { automatedFlow, manualFlow, type WorkflowStep } from './workflow'

type Mode = 'manual' | 'automated'

const actorLabel: Record<WorkflowStep['actor'], string> = {
  person: 'Manual',
  system: 'Automated',
  review: 'Human review',
}

/**
 * Interactive comparison of a manual document process and its intelligent
 * automated equivalent. Implemented as an accessible tab interface.
 */
export function WorkflowVisualiser() {
  const [mode, setMode] = useState<Mode>('manual')
  const baseId = useId()
  const steps = mode === 'manual' ? manualFlow : automatedFlow
  const modes: Mode[] = ['manual', 'automated']

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next: Mode = mode === 'manual' ? 'automated' : 'manual'
    setMode(next)
    document.getElementById(`${baseId}-tab-${next}`)?.focus()
  }

  return (
    <div className="rounded-lg border border-line bg-surface/50 p-5 sm:p-8">
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Process view"
          className="inline-flex rounded-md border border-line bg-bg p-1"
        >
          {modes.map((option) => (
            <button
              key={option}
              id={`${baseId}-tab-${option}`}
              role="tab"
              type="button"
              aria-selected={mode === option}
              aria-controls={`${baseId}-panel`}
              tabIndex={mode === option ? 0 : -1}
              onClick={() => setMode(option)}
              onKeyDown={onKeyDown}
              className="relative min-h-10 rounded-[5px] px-4 text-sm font-medium transition-colors duration-200"
            >
              {mode === option && (
                <m.span
                  layoutId={`${baseId}-pill`}
                  className="absolute inset-0 rounded-[5px] bg-surface-2 shadow-1"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span
                className={`relative ${mode === option ? (option === 'automated' ? 'text-accent' : 'text-fg') : 'text-fg-2'}`}
              >
                {option === 'manual' ? 'Manual process' : 'Intelligent automation'}
              </span>
            </button>
          ))}
        </div>
        <Badge>Illustrative scenario</Badge>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${mode}`}
        className="mt-8"
      >
        <ol className="relative grid gap-3 lg:grid-cols-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {steps.map((step, i) => {
              const Icon = step.icon
              const automated = step.actor === 'system'
              return (
                <m.li
                  key={step.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35, ease, delay: i * 0.06 },
                  }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                  className={`relative rounded-md border p-5 ${
                    automated
                      ? 'border-accent/30 bg-accent-soft'
                      : step.actor === 'review'
                        ? 'border-fg-3/40 bg-bg'
                        : 'border-line bg-bg'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      aria-hidden="true"
                      className={`size-5 ${automated ? 'text-accent' : 'text-fg-2'}`}
                    />
                    <span className="font-mono text-[0.6875rem] text-fg-3">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display font-semibold">{step.label}</h3>
                  <p className="mt-1.5 text-sm text-fg-2">{step.detail}</p>
                  <p
                    className={`mt-4 font-mono text-[0.6875rem] tracking-wide uppercase ${automated ? 'text-accent' : 'text-fg-3'}`}
                  >
                    {actorLabel[step.actor]}
                  </p>
                </m.li>
              )
            })}
          </AnimatePresence>
        </ol>
        <p className="mt-6 text-sm text-fg-3" aria-live="polite">
          {mode === 'manual'
            ? 'Every step depends on someone noticing, reading and retyping. Delays and errors are common.'
            : 'People stay in control of decisions, while the repetitive reading, typing and filing happens automatically.'}
        </p>
      </div>
    </div>
  )
}
