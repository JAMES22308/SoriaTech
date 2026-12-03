import { Link } from 'react-router'
import { Seo } from '@/components/seo/Seo'
import { Emblem } from '@/components/brand/Emblem'
import { ButtonLink } from '@/components/ui/Button'
import { navigation } from '@/config/site'

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden">
      <Seo
        title="Page not found"
        path="/404"
        description="The page you were looking for could not be found."
        noindex
      />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
      <div className="relative container-st grid min-h-[70vh] items-center gap-12 py-20 md:grid-cols-[1fr_auto]">
        <div className="max-w-xl">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-5 text-4xl font-semibold text-balance-tight">
            This page is not part of the system.
          </h1>
          <p className="mt-5 text-lg text-fg-2">
            The link may be out of date, or the address may have been mistyped. Here are some useful
            places to go instead.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
          <nav aria-label="Popular pages" className="mt-12">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-fg-2 hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Emblem className="st-drift hidden h-64 w-auto opacity-20 md:block" />
      </div>
    </section>
  )
}
