import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { ease, stagger } from '@/components/motion/variants'
import { NetworkField } from '@/components/canvas/NetworkField'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  breadcrumbs?: { label: string; to?: string }[]
  children?: ReactNode
}

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

export function PageHero({ eyebrow, title, intro, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-node-line">
      <NetworkField density={0.6} />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-accent/8 blur-[120px]"
        aria-hidden="true"
      />
      <m.div
        initial="hidden"
        animate="visible"
        variants={stagger(0.09)}
        className="relative container-st pt-16 pb-16 sm:pt-24 sm:pb-20"
      >
        {breadcrumbs && (
          <m.nav variants={item} aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-fg-3">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5" />}
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-accent">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-fg-2">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </m.nav>
        )}
        <m.p variants={item} className="eyebrow">
          <span aria-hidden="true">/ </span>
          {eyebrow}
        </m.p>
        <m.h1
          variants={item}
          className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,1.5rem+3.4vw,4.25rem)] leading-[1.02] font-semibold text-balance-tight tracking-[-0.025em]"
        >
          {title}
        </m.h1>
        {intro && (
          <m.p variants={item} className="mt-6 max-w-2xl text-lg text-fg-2">
            {intro}
          </m.p>
        )}
        {children && <m.div variants={item}>{children}</m.div>}
      </m.div>
    </section>
  )
}
