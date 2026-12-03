import type { ReactNode } from 'react'

export function Badge({
  children,
  tone = 'default',
}: {
  children: ReactNode
  tone?: 'default' | 'accent'
}) {
  const tones = {
    default: 'border-line text-fg-2',
    accent: 'border-accent/35 bg-accent-soft text-accent',
  }
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[0.6875rem] font-medium tracking-wide uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
