import { Link } from 'react-router'
import { m } from 'motion/react'
import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal } from '@/components/motion/Reveal'
import { ease, stagger } from '@/components/motion/variants'
import { services } from '@/content/services'
import { serviceTheme } from '@/content/serviceTheme'
import { serviceVisuals } from '@/components/visuals/serviceVisuals'

const pad = (n) => String(n).padStart(2, '0')
const tint = (color, pct) => `color-mix(in srgb, ${color} ${pct}%, transparent)`
// "Web apps…" → "web apps…", but acronyms like "AI grounded…" stay as written.
const softCase = (s) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s)

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

function Label({ children }) {
  return <p className="font-mono text-[9px] tracking-[0.16em] text-fg-3 uppercase">{children}</p>
}

/** Faint grid + coloured glow used behind every workspace-style section. */
function Backdrop({ glow }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${glow}, transparent 60%)` }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
    </>
  )
}

/**
 * Scroll to a service section ourselves instead of letting the browser follow
 * the `#hash` link. A native hash jump adds a history entry that React Router
 * sees as a "POP" navigation with no key, so <ScrollRestoration> restores a
 * stale saved position for it. That races the browser's own jump, and in some
 * browsers the stale position wins, landing on the wrong service. Updating the
 * URL with replaceState keeps the router's state and never fires popstate.
 */
function jumpTo(event, id) {
  const target = document.getElementById(id)
  if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(window.history.state, '', `#${id}`)
  // Keep keyboard / screen reader users in step with the scroll.
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

/** Service node card (same anatomy as the home studio nodes), linking to its section. */
function ServiceJump({ service, index }) {
  const { color, status } = serviceTheme[service.slug]
  const Icon = service.icon
  return (
    <m.li variants={rise}>
      <a
        href={`#${service.slug}`}
        onClick={(e) => jumpTo(e, service.slug)}
        className="group block overflow-hidden rounded-lg border font-mono transition-[box-shadow,border-color] duration-300 hover:shadow-[0_0_22px_var(--glow)]"
        style={{
          '--glow': tint(color, 40),
          borderColor: tint(color, 45),
          background: `color-mix(in srgb, ${color} 7%, #0b1519)`,
        }}
      >
        <span
          className="flex h-5 items-center justify-between px-2.5 text-[8.5px] font-semibold tracking-[0.12em] uppercase"
          style={{ background: color, color: '#06120f' }}
        >
          <span>Service</span>
          <span>{pad(index + 1)}</span>
        </span>
        <span className="flex items-center gap-3 px-3 py-3">
          <span
            className="grid size-9 shrink-0 place-items-center rounded-md border"
            style={{ color, borderColor: tint(color, 35), background: tint(color, 10) }}
          >
            <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-sans text-[13px] leading-tight font-semibold text-fg">
              {service.title}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[9.5px] text-fg-2">
              <span
                className="st-node-pulse size-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 6px ${color}` }}
              />
              {status}
            </span>
          </span>
          <ArrowDown
            aria-hidden="true"
            className="size-4 text-fg-3 transition-transform group-hover:translate-y-0.5 group-hover:text-fg"
          />
        </span>
      </a>
    </m.li>
  )
}

function ServicesHero() {
  return (
    <section className="relative overflow-hidden border-b border-node-line bg-[#051116] pt-10 pb-14 lg:pt-14 lg:pb-20">
      <Backdrop glow="rgb(59 130 246 / 10%)" />
      <m.div
        initial="hidden"
        animate="visible"
        variants={stagger(0.08)}
        className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10"
      >
        <m.div
          variants={rise}
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-fg-3 uppercase"
        >
          <p>
            <span className="text-sm tracking-[0.14em] text-accent">/ Services</span>
            <span className="ml-4">What we build</span>
          </p>
          <p>
            One accountable team <span className="ml-4 text-fg-2">New Zealand</span>
          </p>
        </m.div>

        <div className="mx-auto max-w-[1240px]">
          <m.h1
            variants={rise}
            className="mt-12 max-w-4xl font-display text-[clamp(2.4rem,1.5rem+3.4vw,4.25rem)] leading-[1.02] font-semibold text-balance-tight tracking-[-0.025em]"
          >
            Engineering, intelligence and automation,{' '}
            <em className="font-normal text-accent">under one roof.</em>
          </m.h1>
          <m.p variants={rise} className="mt-6 max-w-2xl text-lg text-fg-2">
            Six connected service areas, delivered by one accountable team. Start with one, or
            combine them for end-to-end solutions.
          </m.p>

          <m.nav variants={rise} aria-label="Service areas" className="mt-12">
            <Label>
              <span aria-hidden="true">⋮⋮ </span>Jump to a service
            </Label>
            <m.ol
              variants={stagger(0.05)}
              className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {services.map((s, i) => (
                <ServiceJump key={s.slug} service={s} index={i} />
              ))}
            </m.ol>
          </m.nav>
        </div>
      </m.div>
    </section>
  )
}

function ServiceSection({ service, index }) {
  const { color, line, status } = serviceTheme[service.slug]
  const Icon = service.icon
  const Visual = serviceVisuals[service.slug]
  const n = pad(index + 1)
  const titleId = `${service.slug}-title`

  return (
    <section
      id={service.slug}
      aria-labelledby={titleId}
      className={`relative scroll-mt-20 overflow-hidden border-b border-node-line py-12 outline-none lg:py-16 ${index % 2 ? 'bg-bg-2' : 'bg-[#051116]'}`}
    >
      <Backdrop glow={tint(color, 9)} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        {/* Meta bar */}
        <div className="grid items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-fg-3 uppercase md:grid-cols-[1fr_auto_1fr]">
          <p>
            <span className="text-sm tracking-[0.14em]" style={{ color }}>
              / Service
            </span>
            <span className="ml-4">{status}</span>
          </p>
          <h2
            id={titleId}
            className="font-sans text-lg tracking-normal text-fg normal-case md:text-center md:text-xl"
          >
            <span className="font-display font-semibold">{service.title}.</span>{' '}
            <em className="font-normal" style={{ color }}>
              {softCase(line)}
            </em>
          </h2>
          <p className="md:text-right">
            Capabilities <span className="ml-4 text-fg-2">{pad(service.offerings.length)}</span>
          </p>
        </div>

        {/* App window */}
        <Reveal className="mx-auto mt-8 max-w-[1240px] overflow-hidden rounded-xl border border-[#1d3338] bg-[#0a171b] shadow-[0_40px_120px_rgb(0_0_0/55%),0_0_0_1px_rgb(66_232_213/4%)]">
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

          <div className="grid lg:grid-cols-[290px_minmax(0,1fr)_320px]">
            {/* Inspector */}
            <div className="flex flex-col gap-4 border-b border-[#1d3338] p-4 lg:border-r lg:border-b-0">
              <div>
                <Label>Inspector · service {n}</Label>
                <div
                  className="mt-2 flex items-center gap-3 rounded-lg border p-3"
                  style={{ borderColor: tint(color, 60), background: tint(color, 8) }}
                >
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-md"
                    style={{ background: color, color: '#06120f' }}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] leading-tight font-semibold text-fg">
                      {service.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-fg-2">{line}</span>
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-fg-2">{service.summary}</p>

              <div>
                <Label>Outcomes · {service.outcomes.length}</Label>
                <ul className="mt-2 space-y-1.5 rounded-md border border-[#1d3338] bg-[#06121a] p-3">
                  {service.outcomes.map((o) => (
                    <li key={o} className="flex gap-2 text-[12px] leading-snug text-fg">
                      <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-live" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/services/${service.slug}`}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-accent py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-on-accent uppercase transition-shadow hover:shadow-glow"
              >
                View service <ArrowRight aria-hidden="true" className="size-3.5" />
                <span className="sr-only">: {service.title}</span>
              </Link>
            </div>

            {/* Canvas */}
            <div className="flex min-w-0 flex-col border-b border-[#1d3338] lg:border-r lg:border-b-0">
              <div className="px-4 pt-3">
                <Label>Canvas</Label>
                <p className="truncate font-mono text-[13px] font-semibold text-fg">
                  {service.slug}-v1
                </p>
              </div>
              <div className="flex flex-1 items-center p-4">
                <div className="w-full">
                  <Visual />
                </div>
              </div>
              <div className="flex items-center justify-between px-4 pb-3 font-mono text-[10px]">
                <span className="text-fg-3">live diagram · illustrative</span>
                <span className="flex items-center gap-1.5" style={{ color }}>
                  {n} / 06
                  <span
                    className="st-node-pulse size-1.5 rounded-full"
                    style={{ background: color }}
                  />
                </span>
              </div>
            </div>

            {/* Capabilities */}
            <div className="p-4">
              <Label>Capabilities · {service.offerings.length}</Label>
              <ul className="mt-2 space-y-2">
                {service.offerings.map((o) => (
                  <li
                    key={o.title}
                    className="rounded-md border px-3 py-2.5"
                    style={{ borderColor: tint(color, 35), background: tint(color, 5) }}
                  >
                    <h3 className="flex items-center gap-2 font-mono text-[11px] text-fg">
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-[2px]"
                        style={{ background: color }}
                      />
                      <span className="flex-1">{o.title}</span>
                      <Check aria-hidden="true" className="size-3.5 text-live" />
                    </h3>
                    <p className="mt-1 text-[12px] leading-snug text-fg-2">{o.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        path="/services"
        description="Custom software engineering, artificial intelligence, intelligent automation and technology consulting for New Zealand businesses."
      />
      <ServicesHero />
      {services.map((service, index) => (
        <ServiceSection key={service.slug} service={service} index={index} />
      ))}
      <ContactCta
        title="Not sure which service you need?"
        text="Tell us the problem. We’ll find the fit."
      />
    </>
  )
}
