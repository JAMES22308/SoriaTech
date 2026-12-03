import { isRouteErrorResponse, useRouteError } from 'react-router'
import { Emblem } from '@/components/brand/Emblem'

/** Last-resort error screen (renders without the normal layout). */
export function RouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <main className="flex min-h-dvh items-center bg-bg">
      <div className="container-st py-20">
        <Emblem className="h-12 w-auto" />
        <h1 className="mt-8 text-3xl font-semibold">
          {notFound ? 'Page not found.' : 'Something went wrong.'}
        </h1>
        <p className="mt-4 max-w-lg text-fg-2">
          {notFound
            ? 'The page you were looking for does not exist.'
            : 'An unexpected error occurred while loading this page. Please refresh, or return to the home page.'}
        </p>
        <a
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-on-accent"
        >
          Back to home
        </a>
      </div>
    </main>
  )
}
