import { useEffect, useState } from 'react'

/** True while the element is off-screen, so decorative loops can pause. */
export function usePauseOffscreen(ref) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(([entry]) => setPaused(!entry?.isIntersecting), {
      threshold: 0,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return paused
}
