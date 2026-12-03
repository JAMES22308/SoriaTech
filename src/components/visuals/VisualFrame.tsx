import { useRef, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

interface VisualFrameProps {
  label: string
  caption?: string
  children: (state: { active: boolean; reduce: boolean }) => ReactNode
  className?: string
}

/**
 * Shared frame for diagram visualisations. Provides `active` (in view and
 * motion allowed) so loops only run when someone can see them.
 */
export function VisualFrame({ label, caption, children, className = '' }: VisualFrameProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-10% 0px -10% 0px' })
  const reduce = useReducedMotion() ?? false
  return (
    <figure
      ref={ref}
      className={`relative overflow-hidden rounded-lg border border-line bg-[radial-gradient(120%_90%_at_50%_0%,var(--st-surface)_0%,var(--st-bg)_70%)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div className="flex items-center justify-between border-b border-line-soft px-4 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-line" />
          <span className="size-1.5 rounded-full bg-line" />
          <span className="size-1.5 rounded-full bg-accent/70" />
        </span>
        <span className="font-mono text-[0.625rem] tracking-[0.14em] text-fg-3 uppercase">
          {label}
        </span>
      </div>
      <div className="relative" role="img" aria-label={caption ?? label}>
        {children({ active: inView && !reduce, reduce })}
      </div>
    </figure>
  )
}
