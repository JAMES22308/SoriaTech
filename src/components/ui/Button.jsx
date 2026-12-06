import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

const base =
  'group relative inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'bg-accent text-on-accent hover:bg-[#6ff0e1] hover:shadow-glow focus-visible:shadow-glow',
  secondary: 'border border-line bg-surface/60 text-fg hover:border-accent/50 hover:bg-surface-2',
  ghost: 'text-fg-2 hover:text-fg',
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
    />
  )
}

export function ButtonLink({
  to,
  variant = 'primary',
  arrow = false,
  children,
  className = '',
  ...rest
}) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  )
}

export function Button({
  variant = 'primary',
  arrow = false,
  children,
  className = '',
  type = 'button',
  ...rest
}) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  )
}
