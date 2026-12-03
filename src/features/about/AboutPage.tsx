import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Emblem } from '@/components/brand/Emblem'
import { principles, values } from '@/content/process'
import { site } from '@/config/site'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        path="/about"
        description="Soria Tech is an independent New Zealand technology business engineering secure, intelligent software, AI and automation for growing organisations."
      />
      <PageHero
        eyebrow="About Soria Tech"
        title="An independent technology partner, built in New Zealand."
        intro={site.description}
      />

      {/* Story + mission/vision */}
      <section aria-labelledby="story-title" className="section-y">
        <div className="container-st grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 id="story-title" className="mt-4 text-3xl font-semibold text-balance-tight">
              Started to make technology genuinely useful.
            </h2>
            <div className="mt-6 space-y-5 text-lg text-fg-2">
              <p>
                Many organisations know technology could help them, but are unsure where to start,
                or have been let down by tools that never quite fitted the way they work.
              </p>
              <p>
                Soria Tech was founded to close that gap: to engineer software, artificial
                intelligence and automation around real business processes, and to explain every
                decision in plain language.
              </p>
              <p>
                We are starting as a focused, independent practice, with the ambition of growing
                into an international technology company without losing the care and accountability
                of working directly with the people who build your solution.
              </p>
            </div>
          </Reveal>
          <Reveal staggerChildren className="space-y-5">
            <RevealItem className="rounded-lg border border-line bg-surface/60 p-7">
              <p className="eyebrow">Mission</p>
              <p className="mt-3 text-fg">{site.mission}</p>
            </RevealItem>
            <RevealItem className="rounded-lg border border-line bg-surface/60 p-7">
              <p className="eyebrow">Vision</p>
              <p className="mt-3 text-fg">{site.vision}</p>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section
        aria-labelledby="values-title"
        className="border-y border-line-soft bg-bg-2 section-y"
      >
        <div className="container-st">
          <SectionHeading
            id="values-title"
            eyebrow="Core values"
            title="What you can expect from us."
          />
          <Reveal
            staggerChildren
            as="ul"
            className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((v) => (
              <RevealItem as="li" key={v.title} className="border-t border-accent/40 pt-6">
                <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-fg-2">{v.description}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Engineering philosophy */}
      <section aria-labelledby="philosophy-title" className="section-y">
        <div className="container-st grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="philosophy-title"
            eyebrow="Engineering philosophy"
            title="Precise, secure and built to be maintained."
            intro="Good engineering is invisible to the people using it. It simply works, stays secure and can change as the business does."
          />
          <Reveal staggerChildren as="ul" className="divide-y divide-line border-y border-line">
            {principles.map((p) => (
              <RevealItem
                as="li"
                key={p.title}
                className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="text-fg-2">{p.description}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* New Zealand identity */}
      <section aria-labelledby="nz-title" className="border-t border-line-soft section-y">
        <div className="container-st grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Proudly New Zealand</p>
            <h2 id="nz-title" className="mt-4 text-3xl font-semibold text-balance-tight">
              Local understanding. International standards.
            </h2>
            <p className="mt-6 text-lg text-fg-2">
              We understand how New Zealand organisations operate, including obligations under the
              Privacy Act 2020, and we engineer to the same standards expected by international
              technology companies. Direct communication, honest advice and a practical, no-nonsense
              approach come as standard.
            </p>
          </Reveal>
          {/* Founder (content from src/config/site.ts) */}
          <Reveal>
            <article
              aria-labelledby="founder-title"
              className="rounded-lg border border-line bg-surface p-8"
            >
              <div className="flex items-center gap-5">
                {site.founder.photo ? (
                  <img
                    src={site.founder.photo}
                    alt={`Portrait of ${site.founder.name}`}
                    width="72"
                    height="72"
                    className="size-18 rounded-md object-cover"
                  />
                ) : (
                  <div className="flex size-18 items-center justify-center rounded-md border border-line bg-bg">
                    <Emblem className="h-9 w-auto" />
                  </div>
                )}
                <div>
                  <p className="eyebrow">{site.founder.role}</p>
                  <h3 id="founder-title" className="mt-1 font-display text-2xl font-semibold">
                    {site.founder.name}
                  </h3>
                </div>
              </div>
              <div className="mt-6 space-y-4 text-fg-2">
                {site.founder.bio.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
