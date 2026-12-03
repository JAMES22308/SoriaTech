import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal } from '@/components/motion/Reveal'
import { services } from '@/content/services'
import { serviceVisuals } from '@/components/visuals/serviceVisuals'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        path="/services"
        description="Custom software engineering, artificial intelligence, intelligent automation and technology consulting for New Zealand businesses."
      />
      <PageHero
        eyebrow="Services"
        title="Engineering, intelligence and automation, under one roof."
        intro="Six connected service areas, delivered by one accountable team. Start with one, or combine them for end-to-end solutions."
      />
      <div className="container-st py-10">
        <nav aria-label="Service areas" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-md border border-line px-3.5 py-2 text-sm text-fg-2 transition-colors hover:border-accent/50 hover:text-fg"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </div>
      {services.map((service, index) => {
        const Icon = service.icon
        const Visual = serviceVisuals[service.slug]
        return (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className={`border-t border-line-soft section-y ${index % 2 === 1 ? 'bg-bg-2' : ''}`}
          >
            <div className="container-st grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-md border border-accent/30 bg-accent-soft">
                    <Icon aria-hidden="true" className="size-5 text-accent" />
                  </span>
                  <span className="font-mono text-sm text-fg-3">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2
                  id={`${service.slug}-title`}
                  className="mt-6 text-3xl font-semibold text-balance-tight"
                >
                  {service.title}
                </h2>
                <p className="mt-5 text-lg text-fg-2">{service.summary}</p>
                <Link
                  to={`/services/${service.slug}`}
                  className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                >
                  More about {service.title.toLowerCase()}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </Reveal>
              <Reveal>
                <Visual />
                <ul className="mt-10 divide-y divide-line border-y border-line">
                  {service.offerings.map((o) => (
                    <li
                      key={o.title}
                      className="grid gap-1 py-5 sm:grid-cols-[1.25rem_1fr] sm:gap-4"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 hidden size-4 text-accent sm:block"
                      />
                      <div>
                        <h3 className="font-display text-lg font-semibold">{o.title}</h3>
                        <p className="mt-1 text-fg-2">{o.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        )
      })}
      <ContactCta
        title="Not sure which service you need?"
        text="Tell us the problem. We’ll find the fit."
      />
    </>
  )
}
