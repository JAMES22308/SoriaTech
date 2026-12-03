import { useRef } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { Check, ShieldCheck, Target, UserCheck } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { useStepper } from '@/hooks/useStepper'
import { usePauseOffscreen } from '@/hooks/usePauseOffscreen'

function Panel({
  label,
  title,
  line,
  color,
  children,
  className = '',
}: {
  label: string
  title: string
  line: string
  color: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <RevealItem className={className}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-node-line bg-node p-4 backdrop-blur-sm sm:p-5">
        <p className="font-mono text-[9.5px] tracking-[0.16em] uppercase" style={{ color }}>
          / {label}
        </p>
        <div className="my-4 grid min-h-24 flex-1 place-items-center sm:my-5 sm:min-h-28">
          {children}
        </div>
        <h3 className="font-display text-base font-semibold text-fg sm:text-lg">{title}</h3>
        <p className="mt-1 text-sm text-fg-2">{line}</p>
      </div>
    </RevealItem>
  )
}

/** Four principles, each with a small live visual. */
export function Principles() {
  const ref = useRef<HTMLElement>(null)
  const paused = usePauseOffscreen(ref)
  const reduce = useReducedMotion() ?? false
  const tick = useStepper(4, 1500, !paused && !reduce)
  const approved = reduce || tick % 2 === 1
  const logs = ['unit tests', 'type check', 'accessibility', 'security scan']

  return (
    <section
      ref={ref}
      aria-labelledby="principles-title"
      data-paused={paused}
      className="relative pt-20 pb-6 lg:pt-24"
    >
      <div className="container-st">
        <SectionHeading id="principles-title" eyebrow="Principles" title="Built on four rules." />
        <Reveal staggerChildren className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Panel
            label="Purpose"
            title="Purpose first"
            line="The problem picks the technology."
            color="var(--st-accent)"
          >
            <div className="relative grid size-24 place-items-center">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="st-node-pulse absolute rounded-full border border-accent/40"
                  style={{ inset: i * 14, animationDelay: `${i * 0.6}s` }}
                />
              ))}
              <Target aria-hidden="true" className="relative size-7 text-accent" />
            </div>
          </Panel>

          <Panel
            label="Security"
            title="Secure by design"
            line="Privacy built in, never bolted on."
            color="var(--st-violet)"
          >
            <div className="relative grid size-24 place-items-center overflow-hidden rounded-2xl border border-violet/40 bg-violet/5">
              <ShieldCheck aria-hidden="true" className="size-9 text-violet" strokeWidth={1.5} />
              {!reduce && (
                <m.span
                  aria-hidden="true"
                  className="absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-violet/30 to-transparent"
                  animate={{ top: ['-25%', '100%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </div>
          </Panel>

          <Panel
            label="Control"
            title="People stay in control"
            line="Humans approve what matters."
            color="var(--st-amber)"
          >
            <div className="w-full max-w-[13rem] rounded-lg border border-node-line bg-[#06121a] p-3 font-mono text-[11px]">
              <div className="flex items-center justify-between text-fg-2">
                <span>draft_reply</span>
                <UserCheck aria-hidden="true" className="size-3.5 text-amber" />
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <m.p
                  key={approved ? 'ok' : 'wait'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className={`mt-2 rounded px-2 py-1 text-center ${approved ? 'bg-live/15 text-live' : 'bg-amber/15 text-amber'}`}
                >
                  {approved ? '✓ approved' : '● awaiting approval'}
                </m.p>
              </AnimatePresence>
            </div>
          </Panel>

          <Panel
            label="Quality"
            title="Built to last"
            line="Tested, documented, maintainable."
            color="var(--st-coral)"
          >
            <ul className="w-full max-w-[13rem] space-y-1.5 font-mono text-[11px]">
              {logs.map((log, i) => {
                const ok = reduce || i <= tick
                return (
                  <li
                    key={log}
                    className="flex items-center justify-between rounded border border-node-line bg-[#06121a] px-2 py-1"
                  >
                    <span className={ok ? 'text-fg-2' : 'text-fg-3'}>{log}</span>
                    {ok ? (
                      <Check aria-hidden="true" className="size-3.5 text-live" />
                    ) : (
                      <span className="st-node-pulse size-1.5 rounded-full bg-coral" />
                    )}
                  </li>
                )
              })}
            </ul>
          </Panel>
        </Reveal>
      </div>
    </section>
  )
}
