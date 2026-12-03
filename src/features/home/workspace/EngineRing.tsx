/** Animated ring/spiral glyphs used for the "engines" (decorative). */
export function EngineRing({
  variant,
  className = '',
}: {
  variant: 0 | 1 | 2
  className?: string
}) {
  const color = variant === 1 ? 'var(--st-blue-deep)' : 'var(--st-accent)'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={`st-engine ${className}`}
      style={{ color }}
    >
      {variant === 0 && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path className="st-spin-slow" d="M20 4a16 16 0 1 1-15 10.5" strokeWidth="2.2" />
          <path
            className="st-spin-rev"
            d="M20 10a10 10 0 1 1-9.4 6.6"
            strokeWidth="2"
            opacity=".8"
          />
          <circle cx="20" cy="20" r="3.4" fill="currentColor" stroke="none" />
        </g>
      )}
      {variant === 1 && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <circle cx="20" cy="20" r="15" strokeWidth="1.2" opacity=".25" />
          <path className="st-spin-slow" d="M20 5a15 15 0 1 1-14.2 10" strokeWidth="3.4" />
        </g>
      )}
      {variant === 2 && (
        <g
          className="st-spin-slow"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          {[0, 72, 144, 216, 288].map((r) => (
            <path key={r} d="M20 20c0-7 5-11 11-10" transform={`rotate(${r} 20 20)`} />
          ))}
        </g>
      )}
    </svg>
  )
}
