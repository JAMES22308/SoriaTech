interface EmblemProps {
  className?: string
  /** Accessible name; omit (decorative) when a text label sits next to it. */
  title?: string
}

/**
 * The Soria Tech geometric ribbon emblem.
 * Vector trace of the supplied brand artwork
 * (public/brand/soria-tech-emblem-source.png). Replace the polygons with
 * the official vector file if one becomes available; do not restyle.
 */
export function Emblem({ className, title }: EmblemProps) {
  return (
    <svg
      viewBox="357 287 540 632"
      className={className}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      focusable="false"
    >
      <polygon fill="var(--st-accent-deep)" points="420,476 612,586 577,607 377,493" />
      <polygon
        fill="var(--st-accent)"
        points="377,450 627,297 877,450 877,487 819,467 627,349 420,476 377,493"
      />
      <polygon fill="var(--st-accent)" points="819,467 877,450 877,487 437,740 377,720" />
      <polygon
        fill="var(--st-accent)"
        points="377,720 437,740 627,855 627,630 662,610 662,835 877,704 877,757 627,909 377,757"
      />
    </svg>
  )
}
