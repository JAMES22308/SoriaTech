import { Link, useParams } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { getService, services } from '@/content/services'
import { solutions } from '@/content/solutions'
import { serviceVisuals } from '@/components/visuals/serviceVisuals'
import { absoluteUrl } from '@/lib/seo'
import NotFoundPage from '@/pages/NotFoundPage'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFoundPage />

  const related = solutions.filter((s) => s.services.includes(service.slug))
  const others = services.filter((s) => s.slug !== service.slug)
  const Visual = serviceVisuals[service.slug]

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
      <PageHero
        eyebrow="Service"
        title={service.title}
        intro={service.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      >
        <div className="mt-9">
          <ButtonLink to="/contact" arrow>
            Discuss your project
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-label={`${service.title} illustrated`} className="pt-[var(--st-space-section)]">
        <div className="container-st">
          <Reveal className="mx-auto max-w-4xl">
            <Visual />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="offer-title" className="section-y">
        <div className="container-st">
          <Reveal>
            <h2 id="offer-title" className="text-3xl font-semibold text-balance-tight">
              What we deliver
            </h2>
          </Reveal>
          <Reveal
            staggerChildren
            as="ul"
            className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
          >
            {service.offerings.map((o) => (
              <RevealItem as="li" key={o.title} className="bg-bg p-7">
                <h3 className="font-display text-lg font-semibold">{o.title}</h3>
                <p className="mt-2 text-sm text-fg-2">{o.description}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        aria-label="Outcomes and approach"
        className="border-y border-line-soft bg-bg-2 section-y"
      >
        <div className="container-st grid gap-14 md:grid-cols-2">
          {[
            { title: 'What you can expect', items: service.outcomes },
            { title: 'How we approach it', items: service.approach },
          ].map((block) => (
            <Reveal key={block.title}>
              <h2 className="text-2xl font-semibold">{block.title}</h2>
              <ul className="mt-6 space-y-4">
                {block.items.map((text) => (
                  <li key={text} className="flex gap-3 text-fg-2">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                    {text}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-y">
          <div className="container-st">
            <Reveal>
              <h2 id="related-title" className="text-3xl font-semibold text-balance-tight">
                Problems this helps solve
              </h2>
            </Reveal>
            <Reveal staggerChildren as="ul" className="mt-10 grid gap-8 md:grid-cols-2">
              {related.map((s) => (
                <RevealItem as="li" key={s.id} className="border-l border-line pl-6">
                  <h3 className="font-display text-lg font-semibold">{s.problem}</h3>
                  <p className="mt-2 text-fg-2">{s.approach}</p>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section aria-labelledby="other-title" className="border-t border-line-soft py-14">
        <div className="container-st">
          <h2 id="other-title" className="font-mono text-xs tracking-[0.14em] text-fg-3 uppercase">
            Other services
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex items-center justify-between rounded-md border border-line px-5 py-4 transition-colors hover:border-accent/50"
                >
                  <span className="font-display font-semibold">{s.title}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-fg-3 transition-all group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
