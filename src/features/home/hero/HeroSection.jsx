import { useRef } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { NetworkField } from '@/components/canvas/NetworkField'
import { ParticleWave } from '@/components/canvas/ParticleWave'
import { ButtonLink } from '@/components/ui/Button'
import { ease, stagger } from '@/components/motion/variants'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { usePauseOffscreen } from '@/hooks/usePauseOffscreen'
import { HeroRadar } from './HeroRadar'
// Alternative right-hand visual (bento grid of service cards). Swap <HeroRadar />
// below for <HeroBento /> and uncomment this import to use it instead.
// import { HeroBento } from './HeroBento'
// Alternative right-hand visual (logo with orbit rings). Swap <HeroBento /> below
// for <HeroEmblem paused={paused} /> and uncomment this import to use it instead.
// import { HeroEmblem } from './HeroEmblem'
// Previous right-hand visual (operations dashboard). Swap <HeroEmblem /> below
// for <HeroDashboard paused={paused} /> and uncomment this import to bring it back.
// import { HeroDashboard } from './HeroDashboard'

const rise = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const proof = [
  { value: '06', label: 'Connected service areas' },
  { value: '01', label: 'Accountable team' },
  { value: 'NZ', label: 'Owned and operated' },
]

/**
 * Home hero: value proposition and calls to action on the left, a
 * product-style operations dashboard on the right. Same studio theme as
 * the rest of the site (network field, particle wave, node cards).
 */
export function HeroSection() {
  const reduce = useReducedMotion() ?? false
  const desktop = useMediaQuery('(min-width: 1024px)')
  const sectionRef = useRef(null)
  const paused = usePauseOffscreen(sectionRef)

  const continueExploring = () =>
    sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      data-paused={paused}
      className="relative overflow-hidden border-b border-node-line"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <NetworkField density={desktop ? 1 : 0.45} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_35%,rgb(66_232_213/8%),transparent_50%),radial-gradient(ellipse_at_75%_45%,rgb(59_130_246/11%),transparent_55%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-90 lg:h-56"
      >
        <ParticleWave />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-5 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16 lg:px-10 lg:pt-20 xl:gap-24 xl:px-16">
        {/* Copy */}
        <m.div initial="hidden" animate="visible" variants={stagger(0.09)} className="min-w-0">
          <m.p
            variants={rise}
            className="inline-flex items-center gap-2 rounded-full border border-node-line bg-node px-3 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-fg-2 uppercase backdrop-blur-sm"
          >
            <span className="st-node-pulse size-1.5 rounded-full bg-live shadow-[0_0_6px_var(--st-live)]" />
            <span className="text-accent">Soria Tech</span>
            <span aria-hidden="true">·</span> New Zealand
          </m.p>

          <m.h1
            variants={rise}
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.4rem,1.2rem+2.9vw,3.75rem)] leading-[1.02] font-semibold text-balance-tight tracking-[-0.03em] text-fg"
          >
            Intelligent technology.{' '}
            <em className="block font-normal text-accent">Real business impact.</em>
          </m.h1>

          <m.p variants={rise} className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-fg-2">
            We engineer custom software, artificial intelligence and intelligent automation for New
            Zealand organisations, built securely and delivered by one accountable team.
          </m.p>

          <m.div variants={rise} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/services" arrow>
              Explore Our Solutions
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Let&apos;s Talk
            </ButtonLink>
          </m.div>

          <m.ul
            variants={rise}
            className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-node-line border-t border-node-line pt-6"
          >
            {proof.map((p) => (
              <li key={p.label} className="px-4 first:pl-0">
                <p className="font-display text-2xl font-semibold text-fg">{p.value}</p>
                <p className="mt-1 font-mono text-[10px] leading-snug tracking-[0.1em] text-fg-3 uppercase">
                  {p.label}
                </p>
              </li>
            ))}
          </m.ul>
        </m.div>

        {/* Brand visual */}
        <m.div
          className="min-w-0"
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
        >
          <HeroRadar paused={paused} />
          {/* <HeroBento /> */}
          {/* <HeroEmblem paused={paused} /> */}
          {/* <HeroDashboard paused={paused} /> */}
        </m.div>
      </div>

      <div className="relative flex flex-col items-center pt-14 pb-16 text-center lg:pt-16 lg:pb-14">
        <button
          type="button"
          onClick={continueExploring}
          aria-label="Continue exploring"
          className="grid size-11 place-items-center rounded-full border border-node-line bg-[rgb(10_18_30/80%)] text-fg transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ChevronDown aria-hidden="true" className="st-drift size-5" />
        </button>
        <p className="mt-3 text-sm font-medium text-fg">Continue exploring</p>
        <p className="mt-1 text-xs text-fg-2">Services · Process · Principles</p>
      </div>
    </section>
  )
}
