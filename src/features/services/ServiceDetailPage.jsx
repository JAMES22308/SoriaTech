import { Link, useParams } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, ChevronRight, CornerDownRight } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { ease, stagger } from '@/components/motion/variants'
import { getService, services } from '@/content/services'
import { serviceTheme } from '@/content/serviceTheme'
import { solutions } from '@/content/solutions'
import { serviceVisuals } from '@/components/visuals/serviceVisuals'
import { absoluteUrl } from '@/lib/seo'
import NotFoundPage from '@/pages/NotFoundPage'

const pad = (n) => String(n).padStart(2, '0')
const tint = (color, pct, base = 'transparent') => `color-mix(in srgb, ${color} ${pct}%, ${base})`

const rise = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

/** Faint grid + coloured glow, as on the home and Services sections. */
function Backdrop({ glow, at = '50% 0%' }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(ellipse at ${at}, ${glow}, transparent 60%)` }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
    </>
  )
}

/** Mono eyebrow + display heading, coloured for the current service. */
function Heading({ id, eyebrow, title, note, color }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color }}>
          <span aria-hidden="true">/ </span>
          {eyebrow}
        </p>
        <h2
          id={id}
          className="mt-3 font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.02em]"
        >
          {title}
        </h2>
      </div>
      {note && (
        <p className="font-mono text-[10px] tracking-[0.16em] text-fg-3 uppercase">{note}</p>
      )}
    </Reveal>
  )
}

function Hero({ service, index, color, line, status }) {
  const reduce = useReducedMotion() ?? false
  const Icon = service.icon
  const Visual = serviceVisuals[service.slug]
  return (
    <section
      aria-labelledby="service-title"
      className="relative overflow-hidden border-b border-node-line bg-[#051116]"
    >
      <Backdrop glow={tint(color, 12)} at="75% 30%" />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 pt-8 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:px-10 lg:pt-10 lg:pb-20 xl:px-16">
        <m.div initial="hidden" animate="visible" variants={stagger(0.08)} className="min-w-0">
          <m.nav variants={rise} aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-fg-3">
              <li>
                <Link to="/" className="hover:text-fg">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3" />
                <Link to="/services" className="hover:text-fg">
                  Services
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3" />
                <span aria-current="page" className="text-fg-2">
                  {service.title}
                </span>
              </li>
            </ol>
          </m.nav>

          {/* Node-style badge */}
          <m.div
            variants={rise}
            className="mt-8 inline-flex overflow-hidden rounded-lg border font-mono"
            style={{ borderColor: tint(color, 50), background: tint(color, 7, '#0b1519') }}
          >
            <span
              className="flex items-center px-2.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase"
              style={{ background: color, color: '#06120f' }}
            >
              Service {pad(index + 1)}
            </span>
            <span className="flex items-center gap-2 px-3 py-1.5 text-[10.5px] text-fg-2">
              <Icon aria-hidden="true" className="size-3.5" style={{ color }} />
              <span
                className="st-node-pulse size-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 6px ${color}` }}
              />
              {status}
            </span>
          </m.div>

          <m.h1
            variants={rise}
            id="service-title"
            className="mt-5 font-display text-[clamp(2.3rem,1.3rem+3vw,3.75rem)] leading-[1.03] font-semibold text-balance-tight tracking-[-0.03em]"
          >
            {service.title}
          </m.h1>
          <m.p
            variants={rise}
            className="mt-3 font-display text-[clamp(1.25rem,1rem+0.8vw,1.6rem)] italic"
            style={{ color }}
          >
            {line}
          </m.p>
          <m.p variants={rise} className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-fg-2">
            {service.summary}
          </m.p>

          {/* What you get, at a glance */}
          <m.ul variants={rise} className="mt-7 space-y-2.5">
            {service.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3 text-[15px] text-fg">
                <span
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md"
                  style={{ background: tint(color, 15), color }}
                >
                  <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                </span>
                {o}
              </li>
            ))}
          </m.ul>

          <m.div variants={rise} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact" arrow>
              Discuss your project
            </ButtonLink>
            <a
              href="#included"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-surface/60 px-5 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:bg-surface-2"
            >
              What&apos;s included
            </a>
          </m.div>
        </m.div>

        {/* Diagram in an app window */}
        <m.div
          className="min-w-0"
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
        >
          <div className="overflow-hidden rounded-xl border border-[#1d3338] bg-[#0a171b] shadow-[0_40px_120px_rgb(0_0_0/55%),0_0_0_1px_rgb(66_232_213/4%)]">
            <div className="flex items-center gap-3 border-b border-[#1d3338] px-4 py-2.5">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </span>
              <p className="mx-auto max-w-full truncate rounded-md border border-[#1d3338] bg-[#06121a] px-4 py-1 font-mono text-[10.5px] text-fg-3">
                soriatech / services / <span className="text-fg">{service.slug}</span>
              </p>
              <span aria-hidden="true" className="w-12" />
            </div>
            <div className="p-3 sm:p-4">
              <Visual />
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}

function Included({ service, color }) {
  const count = service.offerings.length
  return (
    <section
      id="included"
      aria-labelledby="included-title"
      className="relative scroll-mt-20 overflow-hidden border-b border-node-line bg-bg-2 py-16 lg:py-20"
    >
      <Backdrop glow={tint(color, 7)} />
      <div className="relative container-st">
        <Heading
          id="included-title"
          eyebrow="What's included"
          title="Everything you need, in one place."
          note={`Capabilities · ${pad(count)}`}
          color={color}
        />
        <Reveal staggerChildren as="ul" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {service.offerings.map((o, i) => (
            <RevealItem
              as="li"
              key={o.title}
              className={`${count % 2 && i === count - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div
                className="h-full overflow-hidden rounded-lg border bg-node"
                style={{ borderColor: tint(color, 40) }}
              >
                <span
                  className="flex h-5 items-center justify-between px-3 font-mono text-[8.5px] font-semibold tracking-[0.12em] uppercase"
                  style={{ background: color, color: '#06120f' }}
                >
                  <span>Included</span>
                  <span>{pad(i + 1)}</span>
                </span>
                <div className="p-4">
                  <h3 className="font-display text-[15px] leading-snug font-semibold text-fg">
                    {o.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{o.description}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Approach({ service, color }) {
  return (
    <section
      aria-labelledby="approach-title"
      className="relative overflow-hidden border-b border-node-line bg-[#051116] py-16 lg:py-20"
    >
      <Backdrop glow="rgb(59 130 246 / 8%)" at="50% 100%" />
      <div className="relative container-st">
        <Heading
          id="approach-title"
          eyebrow="How we work"
          title="Simple, clear steps."
          note={`Steps · ${pad(service.approach.length)}`}
          color={color}
        />
        <Reveal staggerChildren as="ol" className="relative mt-10 grid gap-4 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="absolute top-[2.6rem] right-[16%] left-[16%] hidden h-px md:block"
            style={{ background: `linear-gradient(90deg, ${color}, var(--st-blue))` }}
          />
          {service.approach.map((text, i) => (
            <RevealItem as="li" key={text} className="relative">
              <div
                className="h-full overflow-hidden rounded-xl border bg-node backdrop-blur-sm"
                style={{ borderColor: tint(color, 45) }}
              >
                <span
                  className="flex h-6 items-center justify-between px-3 font-mono text-[9.5px] font-semibold tracking-[0.14em] uppercase"
                  style={{ background: color, color: '#06120f' }}
                >
                  <span>Step</span>
                  <span>{pad(i + 1)}</span>
                </span>
                <p className="p-5 font-display text-[17px] leading-snug font-semibold text-fg">
                  {text}
                </p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Problems({ related, color }) {
  if (related.length === 0) return null
  return (
    <section
      aria-labelledby="problems-title"
      className="relative overflow-hidden border-b border-node-line bg-bg-2 py-16 lg:py-20"
    >
      <Backdrop glow="rgb(255 122 92 / 6%)" />
      <div className="relative container-st">
        <Heading
          id="problems-title"
          eyebrow="Sound familiar?"
          title="Problems we solve."
          color={color}
        />
        <Reveal staggerChildren as="ul" className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => {
            const Icon = s.icon
            return (
              <RevealItem
                as="li"
                key={s.id}
                className="flex flex-col rounded-xl border border-node-line bg-node p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-coral/30 bg-coral/10 text-coral">
                    <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display text-[16px] leading-snug font-semibold text-fg">
                    {s.problem}
                  </h3>
                </div>
                <p
                  className="mt-4 flex gap-2.5 rounded-lg border px-3 py-2.5 text-sm leading-relaxed text-fg-2"
                  style={{ borderColor: tint(color, 30), background: tint(color, 5) }}
                >
                  <CornerDownRight
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                    style={{ color }}
                  />
                  <span>
                    <span className="font-medium text-fg">The fix: </span>
                    {s.approach}
                  </span>
                </p>
              </RevealItem>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

function OtherServices({ current }) {
  return (
    <section aria-labelledby="other-title" className="py-14">
      <div className="container-st">
        <h2
          id="other-title"
          className="font-mono text-[11px] tracking-[0.16em] text-fg-3 uppercase"
        >
          <span aria-hidden="true">⋮⋮ </span>Explore other services
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => {
            if (s.slug === current) return null
            const c = serviceTheme[s.slug].color
            const Icon = s.icon
            return (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border font-mono transition-shadow duration-300 hover:shadow-[0_0_22px_var(--glow)]"
                  style={{
                    '--glow': tint(c, 35),
                    borderColor: tint(c, 40),
                    background: tint(c, 6, '#0b1519'),
                  }}
                >
                  <span
                    className="flex h-5 items-center justify-between px-2.5 text-[8.5px] font-semibold tracking-[0.12em] uppercase"
                    style={{ background: c, color: '#06120f' }}
                  >
                    <span>Service</span>
                    <span>{pad(i + 1)}</span>
                  </span>
                  <span className="flex flex-1 items-center gap-2.5 px-3 py-3">
                    <Icon aria-hidden="true" className="size-4 shrink-0" style={{ color: c }} />
                    <span className="flex-1 font-sans text-[13px] leading-tight font-semibold text-fg">
                      {s.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-fg-3 transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
                    />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFoundPage />

  const index = services.findIndex((s) => s.slug === service.slug)
  const { color, line, status } = serviceTheme[service.slug]
  const related = solutions.filter((s) => s.services.includes(service.slug))

  return (
    <>
      <Seo
        title={service.title}
        path={`/services/${service.slug}`}
        description={service.summary}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          areaServed: 'NZ',
          provider: { '@type': 'Organization', name: 'Soria Tech', url: absoluteUrl('/') },
        }}
      />
      <Hero service={service} index={index} color={color} line={line} status={status} />
      <Included service={service} color={color} />
      <Approach service={service} color={color} />
      <Problems related={related} color={color} />
      <OtherServices current={service.slug} />
      <ContactCta
        title={`Let’s talk about ${service.title.toLowerCase()}.`}
        text="Tell us what’s slowing you down. We’ll show you what’s possible."
      />
    </>
  )
}
