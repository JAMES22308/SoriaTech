import type { ReactNode } from 'react'
import { useParams } from 'react-router'
import { Info } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal } from '@/components/motion/Reveal'
import { Badge } from '@/components/ui/Badge'
import { getWork } from '@/content/work'
import NotFoundPage from '@/pages/NotFoundPage'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal
      as="section"
      className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12"
    >
      <h2 className="font-mono text-xs tracking-[0.14em] text-accent uppercase">{title}</h2>
      <div className="text-lg text-fg-2">{children}</div>
    </Reveal>
  )
}

export default function WorkDetailPage() {
  const { slug } = useParams()
  const item = getWork(slug)
  if (!item) return <NotFoundPage />

  return (
    <>
      <Seo
        title={item.title}
        path={`/work/${item.slug}`}
        description={item.summary}
        type="article"
      />
      <PageHero
        eyebrow={item.kind}
        title={item.title}
        intro={item.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/work' },
          { label: item.title },
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-2">
          <Badge tone="accent">{item.kind}</Badge>
          <Badge>Status: {item.status}</Badge>
        </div>
      </PageHero>

      <div className="container-st section-y">
        {!item.isClientWork && (
          <div className="mb-12 flex gap-3 rounded-md border border-line bg-surface/50 p-5 text-sm text-fg-2">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            <p>
              This is a {item.kind.toLowerCase()} by Soria Tech, not a client project. It describes
              what the solution does and how it is built; no commercial results are claimed.
            </p>
          </div>
        )}
        <Block title="Overview">
          <p>{item.overview}</p>
        </Block>
        <Block title="Business challenge">
          <p>{item.challenge}</p>
        </Block>
        <Block title="Proposed solution">
          <p>{item.solution}</p>
        </Block>
        <Block title="Technical architecture">
          <ol className="space-y-3">
            {item.architecture.map((layer, i) => (
              <li key={layer} className="flex items-center gap-4">
                <span className="font-mono text-xs text-fg-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-fg">{layer}</span>
              </li>
            ))}
          </ol>
        </Block>
        <Block title="Technologies">
          <ul className="flex flex-wrap gap-2">
            {item.technologies.map((t) => (
              <li
                key={t}
                className="rounded-sm border border-line px-2.5 py-1 font-mono text-sm text-fg-2"
              >
                {t}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Implementation">
          <ol className="list-decimal space-y-2 pl-5 marker:text-fg-3">
            {item.process.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </Block>
        <Block title="Results">
          {item.verifiedResults.length > 0 ? (
            <ul className="list-disc space-y-2 pl-5">
              {item.verifiedResults.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            <p>
              No results are reported for demonstrations. Verified results will only be published
              for approved client work.
            </p>
          )}
        </Block>
        {item.screenshots.length > 0 && (
          <Block title="Screenshots">
            <div className="grid gap-4 sm:grid-cols-2">
              {item.screenshots.map((s) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="rounded-md border border-line"
                />
              ))}
            </div>
          </Block>
        )}
      </div>
      <ContactCta />
    </>
  )
}
