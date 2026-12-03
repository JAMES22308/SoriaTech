import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { ButtonLink } from '@/components/ui/Button'
import { DesktopNav } from '@/components/navigation/DesktopNav'
import { MobileMenu } from '@/components/navigation/MobileMenu'

export function Header() {
  const { pathname } = useLocation()
  // The menu is "open for a path": navigating anywhere closes it automatically.
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const [scrolled, setScrolled] = useState(false)
  const close = useCallback(() => setOpenPath(null), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-[var(--st-z-header)] border-b border-node-line backdrop-blur-md transition-[background-color] duration-300 ${
          scrolled || open ? 'bg-bg/90' : 'bg-bg/60'
        }`}
      >
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-6">
          <Logo />
          <DesktopNav />
          <div className="flex items-center justify-end gap-2">
            <ButtonLink
              to="/contact"
              arrow
              className="shadow-[0_0_24px_rgb(66_232_213/35%)] max-sm:hidden"
            >
              Let&apos;s Talk
            </ButtonLink>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-md text-fg transition-colors hover:bg-surface lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              {open ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>
      {/* Outside <header>: its backdrop-filter would otherwise become the
        containing block for this fixed panel and collapse it. */}
      <MobileMenu id="mobile-menu" open={open} onClose={close} />
    </>
  )
}
