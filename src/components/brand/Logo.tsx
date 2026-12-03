import { Link } from 'react-router'
import { site } from '@/config/site'
import { Emblem } from './Emblem'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 rounded-md ${className}`}
      aria-label={`${site.name} home`}
    >
      <Emblem className="h-7 w-auto transition-transform duration-300 ease-out group-hover:-translate-y-0.5" />
      <span className="font-display text-[1.0625rem] font-semibold tracking-tight text-fg">
        Soria<span className="text-accent"> Tech</span>
      </span>
    </Link>
  )
}
