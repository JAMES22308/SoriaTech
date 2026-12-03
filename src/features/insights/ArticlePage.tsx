import { useParams } from 'react-router'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Badge } from '@/components/ui/Badge'
import { getArticle } from '@/content/insights'
import { formatDate } from '@/lib/format'
import { renderMarkdown } from '@/lib/markdown'
import { absoluteUrl } from '@/lib/seo'
import NotFoundPage from '@/pages/NotFoundPage'

export default function ArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFoundPage />

  return (
    <>
      <Seo
        title={article.title}
        path={`/insights/${article.slug}`}
        description={article.description}
        type="article"
        noindex={article.draft}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          author: { '@type': 'Organization', name: article.author },
          publisher: { '@type': 'Organization', name: 'Soria Tech', url: absoluteUrl('/') },
        }}
      />
      <PageHero
        eyebrow={article.topic}
        title={article.title}
        intro={article.description}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Insights', to: '/insights' },
          { label: article.title },
        ]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-fg-3">
          {article.draft && <Badge>Draft (dev only)</Badge>}
          <span>{article.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readingMinutes} min read</span>
        </div>
      </PageHero>
      <article className="container-st section-y">
        <div className="prose-st mx-auto max-w-[68ch]">{renderMarkdown(article.body)}</div>
      </article>
      <ContactCta />
    </>
  )
}
