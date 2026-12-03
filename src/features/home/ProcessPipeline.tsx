import { useRef } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { Compass, Hammer, PenTool, Rocket, TrendingUp } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useStepper } from '@/hooks/useStepper'
import { usePauseOffscreen } from '@/hooks/usePauseOffscreen'
import { ease } from '@/components/motion/variants'

const steps = [
  { title: 'Discover', line: 'Map how work flows', icon: Compass, color: 'var(--st-accent)' },
  { title: 'Design', line: 'Shape the solution', icon: PenTool, color: 'var(--st-violet)' },
  { title: 'Build', line: 'Ship in small steps', icon: Hammer, color: 'var(--st-amber)' },
  { title: 'Launch', line: 'Deploy and train', icon: Rocket, color: 'var(--st-coral)' },
  { title: 'Improve', line: 'Monitor and refine', icon: TrendingUp, color: 'var(--st-blue)' },
]

/** Delivery process as a live pipeline: a pulse moves from step to step. */
export function ProcessPipeline() {
  const ref = useRef<HTMLElement>(null)
  const paused = usePauseOffscreen(ref)
  const reduce = useReducedMotion() ?? false
  const step = useStepper(steps.length, 1600, !paused && !reduce)
  const active = reduce ? -1 : step

  return (
    <section
      ref={ref}
      aria-labelledby="process-title"
      data-paused={paused}
      className="relative overflow-hidden border-y border-node-line bg-bg-2 py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(59_130_246/10%),transparent_60%)]"
      />
      <div className="relative container-st">
        <SectionHeading id="process-title" eyebrow="Process" title="How we deliver." />
        <ol className="relative mt-14 grid gap-4 md:grid-cols-5 md:gap-6">
          {/* Track + travelling progress (desktop) */}
          <span
            aria-hidden="true"
            className="absolute top-[3.25rem] right-[10%] left-[10%] hidden h-px bg-node-line md:block"
          />
          {!reduce && (
            <m.span
              aria-hidden="true"
              className="absolute top-[3.25rem] left-[10%] hidden h-px origin-left bg-gradient-to-r from-accent via-violet to-blue shadow-[0_0_10px_var(--st-accent)] md:block"
              style={{ width: '80%' }}
              animate={{ scaleX: active / (steps.length - 1) }}
              transition={{ duration: 0.9, ease }}
            />
          )}
          {steps.map((s, i) => {
            const Icon = s.icon
            const done = reduce || i <= active
            return (
              <li key={s.title} className="relative">
                <div
                  className="relative overflow-hidden rounded-xl border bg-node backdrop-blur-sm transition-[border-color] duration-500"
                  style={{
                    borderColor: done ? s.color : 'var(--st-node-line)',
                  }}
                >
                  <span
                    className="flex h-6 items-center justify-between px-3 font-mono text-[9.5px] font-semibold tracking-[0.14em] uppercase transition-colors duration-500"
                    style={{
                      background: done ? s.color : 'var(--st-surface-2)',
                      color: done ? '#06120f' : 'var(--st-fg-3)',
                    }}
                  >
                    <span>Step</span>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <div className="flex items-center gap-3 p-4 md:flex-col md:items-start">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-lg border transition-colors duration-500"
                      style={{
                        color: done ? s.color : 'var(--st-fg-3)',
                        borderColor: `color-mix(in srgb, ${s.color} ${done ? 40 : 15}%, transparent)`,
                      }}
                    >
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-fg">{s.title}</h3>
                      <p className="mt-0.5 text-sm text-fg-2">{s.line}</p>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
