import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { Badge } from '@/components/ui/Badge'
import { articles, insightTopics } from '@/content/insights'
import { formatDate } from '@/lib/format'

export default function InsightsPage() {
  return (
    <>
      <Seo
        title="Insights"
        path="/insights"
        description="Articles from Soria Tech on artificial intelligence, software engineering, business automation, technology trends and AI privacy."
      />
      <PageHero
        eyebrow="Insights"
        title="Practical thinking on technology and business."
        intro="Clear, useful writing on AI, software and automation, without the hype."
      />
      <section aria-labelledby="articles-title" className="section-y">
        <div className="container-st grid gap-14 lg:grid-cols-[1fr_16rem]">
          <div>
            <h2 id="articles-title" className="sr-only">
              Articles
            </h2>
            {articles.length === 0 ? (
              <Reveal className="rounded-lg border border-dashed border-line p-10 text-center">
                <p className="font-display text-xl font-semibold">
                  Our first articles are on the way.
                </p>
                <p className="mx-auto mt-3 max-w-md text-fg-2">
                  We are preparing practical guides on AI, automation and software. In the meantime,
                  we are happy to answer your questions directly.
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
                >
                  Ask us a question
                </Link>
              </Reveal>
            ) : (
              <Reveal staggerChildren as="ul" className="divide-y divide-line border-y border-line">
                {articles.map((a) => (
                  <RevealItem as="li" key={a.slug}>
                    <Link to={`/insights/${a.slug}`} className="group block py-8">
                      <div className="flex flex-wrap items-center gap-3 text-sm text-fg-3">
                        <Badge tone="accent">{a.topic}</Badge>
                        {a.draft && <Badge>Draft (dev only)</Badge>}
                        <time dateTime={a.date}>{formatDate(a.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{a.readingMinutes} min read</span>
                      </div>
                      <h3 className="mt-4 flex items-start justify-between gap-4 font-display text-2xl font-semibold transition-colors group-hover:text-accent">
                        {a.title}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 shrink-0 text-fg-3 group-hover:text-accent"
                        />
                      </h3>
                      <p className="mt-2 max-w-2xl text-fg-2">{a.description}</p>
                    </Link>
                  </RevealItem>
                ))}
              </Reveal>
            )}
          </div>
          <aside aria-labelledby="topics-title">
            <h2
              id="topics-title"
              className="font-mono text-xs tracking-[0.14em] text-fg-3 uppercase"
            >
              Topics we cover
            </h2>
            <ul className="mt-5 space-y-3">
              {insightTopics.map((t) => (
                <li key={t} className="border-l border-line pl-4 text-fg-2">
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
