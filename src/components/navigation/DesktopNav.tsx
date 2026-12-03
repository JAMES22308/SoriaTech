import { NavLink, useLocation } from 'react-router'
import { m } from 'motion/react'
import { navigation } from '@/config/site'
import { preloadRoute } from '@/app/routes'

export function DesktopNav() {
  const { pathname } = useLocation()

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-4">
        {navigation.map((item) => {
          const active = pathname === item.to || pathname.startsWith(`${item.to}/`)
          return (
            <li key={item.to} className="relative">
              <NavLink
                to={item.to}
                onMouseEnter={() => preloadRoute(item.to)}
                onFocus={() => preloadRoute(item.to)}
                className={`relative block rounded-md px-3.5 py-2 text-[0.9rem] transition-colors duration-200 ${active ? 'text-fg' : 'text-fg-2 hover:text-fg'}`}
              >
                {item.label}
              </NavLink>
              {active && (
                <m.span
                  layoutId="nav-indicator"
                  aria-hidden="true"
                  className="absolute inset-x-1 -bottom-[13px] h-[2px] rounded-full bg-accent shadow-[0_0_14px_2px_var(--st-accent)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
