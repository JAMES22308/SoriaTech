import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

/**
 * Shared frame for diagram visualisations, styled like the home studio panels.
 * Provides `active` (in view and motion allowed) so loops only run when
 * someone can see them.
 */
export function VisualFrame({ label, caption, children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-10% 0px -10% 0px' })
  // Latches true the first time the frame is seen. Entrance animations key off
  // this (observed on the HTML <figure>) rather than per-element whileInView on
  // SVG children, which iOS Safari does not reliably report as intersecting.
  const seen = useInView(ref, { once: true, amount: 0.15 })
  const reduce = useReducedMotion() ?? false
  return (
    <figure
      ref={ref}
      className={`relative overflow-hidden rounded-lg border border-[#1d3338] bg-[radial-gradient(120%_90%_at_50%_0%,#0d1d22_0%,#06121a_70%)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="relative flex items-center justify-between border-b border-[#1d3338] px-3 py-2 font-mono text-[9px] tracking-[0.16em] uppercase">
        <span className="text-fg-3">
          <span aria-hidden="true">⋮⋮ </span>
          {label}
        </span>
        <span className="flex items-center gap-1.5 text-live" aria-hidden="true">
          <span className="st-node-pulse size-1.5 rounded-full bg-live shadow-[0_0_6px_var(--st-live)]" />
          Live
        </span>
      </div>
      <div className="relative" role="img" aria-label={caption ?? label}>
        {children({ active: inView && !reduce, seen: seen || reduce, reduce })}
      </div>
    </figure>
  )
}
