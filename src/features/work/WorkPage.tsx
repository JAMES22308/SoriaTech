import { Link } from 'react-router'
import { ArrowUpRight, Info } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { Badge } from '@/components/ui/Badge'
import { work } from '@/content/work'

export default function WorkPage() {
  const clientWork = work.filter((w) => w.isClientWork)
  const demos = work.filter((w) => !w.isClientWork)

  return (
    <>
      <Seo
        title="Our Work"
        path="/work"
        description="Software demonstrations, AI prototypes and automation research from Soria Tech, clearly labelled, with case studies to follow."
      />
      <PageHero
        eyebrow="Our work"
        title="Demonstrations, prototypes and research."
        intro="A look at the solutions we are building and exploring. Client case studies will be published here once approved by our clients."
      />
      <section aria-labelledby="demos-title" className="section-y">
        <div className="container-st">
          <Reveal className="flex gap-3 rounded-md border border-line bg-surface/50 p-5 text-sm text-fg-2">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            <p>
              Everything on this page is a clearly labelled demonstration or research concept, not
              work completed for a client. We never publish client information without permission.
            </p>
          </Reveal>

          {clientWork.length > 0 && (
            <h2 className="mt-14 text-2xl font-semibold">Client case studies</h2>
          )}

          <h2 id="demos-title" className="mt-14 text-2xl font-semibold">
            Demonstrations and R&amp;D
          </h2>
          <Reveal staggerChildren as="ul" className="mt-8 grid gap-5 md:grid-cols-2">
            {demos.map((item) => (
              <RevealItem as="li" key={item.slug}>
                <Link
                  to={`/work/${item.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line bg-surface/40 p-7 transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:bg-surface hover:shadow-2"
                >
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="accent">{item.kind}</Badge>
                    <Badge>{item.status}</Badge>
                  </div>
                  <h3 className="mt-6 flex items-start justify-between gap-4 font-display text-2xl font-semibold">
                    {item.title}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 text-fg-3 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </h3>
                  <p className="mt-3 text-fg-2">{item.summary}</p>
                  <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-7 font-mono text-xs text-fg-3">
                    {item.technologies.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </Link>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>
      <ContactCta title="Want to see a demonstration?" text="We’ll walk you through one." />
    </>
  )
}
