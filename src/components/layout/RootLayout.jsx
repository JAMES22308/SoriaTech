import { Suspense, useEffect, useRef, useState } from 'react'
import { ScrollRestoration, useLocation, useOutlet } from 'react-router'
import { LazyMotion, MotionConfig, m } from 'motion/react'
import { pageTransition } from '@/components/motion/variants'
import { ChatWidget } from '@/features/chatbot/ChatWidget'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

const loadMotionFeatures = () => import('@/components/motion/features').then((mod) => mod.default)

function PageFallback() {
  return <div className="min-h-dvh" aria-hidden="true" />
}

export function RootLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const lastPath = useRef(location.pathname)
  const [firstPath] = useState(location.pathname)

  // After client-side navigation, move focus to the new page's <h1> so
  // keyboard and screen reader users start at the top of the new content.
  // The new page may still be loading (lazy route) or waiting for the old
  // page's exit animation, so wait until a *different* <h1> appears.
  useEffect(() => {
    // Only after a real navigation (not first load or StrictMode re-runs).
    if (lastPath.current === location.pathname) return undefined
    lastPath.current = location.pathname

    const previous = document.querySelector('main h1')
    const started = Date.now()
    const timer = window.setInterval(() => {
      const heading = document.querySelector('main h1')
      if (heading && heading !== previous) {
        window.clearInterval(timer)
        heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      } else if (Date.now() - started > 4000) {
        window.clearInterval(timer)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [location.pathname])

  return (
    // LazyMotion + `m` keeps the animation bundle small; domMax adds the
    // layout animations used by the nav indicator and workflow visualiser.
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SkipLink />
        <div className="flex min-h-dvh flex-col">
          <Header />
          {/* Footer waits with the page, so it never jumps down as content loads */}
          <Suspense fallback={<PageFallback />}>
            <main id="main" className="flex-1">
              {/* Enter-only transition: the new page rises in once it is ready.
                  (Exit animations can stall navigation while a lazy page is
                  still loading, so they are deliberately not used.) The
                  landing page skips it: its hero has its own entrance. */}
              <m.div
                key={location.pathname}
                variants={pageTransition}
                initial={location.pathname === firstPath ? false : 'initial'}
                animate="enter"
              >
                <Suspense fallback={<PageFallback />}>{outlet}</Suspense>
              </m.div>
            </main>
            <Footer />
          </Suspense>
        </div>
        <ChatWidget />
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  )
}
