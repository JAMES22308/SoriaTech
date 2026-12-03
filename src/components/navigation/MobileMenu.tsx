import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { navigation } from '@/config/site'
import { ButtonLink } from '@/components/ui/Button'
import { ease } from '@/components/motion/variants'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  id: string
}

export function MobileMenu({ open, onClose, id }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  // Close on Escape, lock page scroll, and move focus into the menu.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id={id}
          ref={panelRef}
          className="fixed inset-x-0 top-16 bottom-0 z-[var(--st-z-menu)] overflow-y-auto border-t border-line bg-bg/98 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <nav aria-label="Mobile" className="container-st py-8">
            <m.ul
              className="flex flex-col"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {[
                { label: 'Home', to: '/' },
                ...navigation,
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <m.li
                  key={item.to}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex min-h-14 items-center border-b border-line-soft font-display text-2xl font-medium transition-colors ${isActive ? 'text-accent' : 'text-fg hover:text-accent'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </m.li>
              ))}
            </m.ul>
            <div className="mt-10">
              <ButtonLink to="/contact" arrow onClick={onClose} className="w-full">
                Let&apos;s Talk
              </ButtonLink>
            </div>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  )
}
