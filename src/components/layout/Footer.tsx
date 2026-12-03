import { Link } from 'react-router'
import { footerLinks, site } from '@/config/site'
import { Emblem } from '@/components/brand/Emblem'

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: readonly { label: string; to: string }[]
}) {
  return (
    <div>
      <h2 className="font-mono text-xs tracking-[0.14em] text-fg-3 uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-sm text-fg-2 transition-colors duration-200 hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="container-st grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-md"
            aria-label={`${site.name} home`}
          >
            <Emblem className="h-9 w-auto" />
            <span className="font-display text-lg font-semibold">{site.name}</span>
          </Link>
          <p className="mt-5 text-sm text-fg-2">{site.tagline}</p>
          <p className="mt-2 text-sm text-fg-3">
            Independent technology business, proudly based in {site.country}.
          </p>
          {site.email && (
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-sm text-accent hover:underline"
            >
              {site.email}
            </a>
          )}
        </div>
        <FooterColumn title="Company" links={footerLinks.company} />
        <FooterColumn title="Services" links={footerLinks.services} />
        <FooterColumn title="Legal" links={footerLinks.legal} />
      </div>
      <div className="border-t border-line">
        <div className="container-st flex flex-col gap-2 py-6 text-xs text-fg-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName ?? site.name}. All rights reserved.
          </p>
          {site.nzbn && <p>NZBN {site.nzbn}</p>}
          {site.social.length > 0 && (
            <ul className="flex gap-4">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}
