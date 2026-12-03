import { site } from '@/config/site'

export function absoluteUrl(path: string): string {
  return `${site.url}${path === '/' ? '/' : path}`
}

export function organisationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    logo: absoluteUrl('/brand/soria-tech-emblem.svg'),
    slogan: site.tagline,
    description: site.description,
    areaServed: 'NZ',
    knowsAbout: [
      'Software development',
      'Artificial intelligence',
      'Business process automation',
      'Intelligent document automation',
      'Technology consulting',
    ],
    ...(site.email ? { email: site.email } : {}),
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
  }
}
